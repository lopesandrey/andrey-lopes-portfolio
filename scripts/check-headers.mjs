import { readFileSync, realpathSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const GLOBAL_BLOCK = '/*';
const MIN_HSTS_MAX_AGE = 31536000;

/** CSP directives and their exact required source lists. */
const REQUIRED_CSP = [
  ['default-src', ["'self'"]],
  ['script-src', ["'self'"]],
  ['base-uri', ["'self'"]],
  ['form-action', ["'none'"]],
  ['frame-ancestors', ["'none'"]],
];

const FORBIDDEN_CSP_KEYWORDS = ["'unsafe-inline'", "'unsafe-eval'"];

const REQUIRED_PERMISSIONS = ['camera', 'microphone', 'geolocation', 'payment'];

/**
 * Parses a Cloudflare `_headers` file into path blocks.
 * A non-indented line starts a block; indented `Name: value` lines belong to it.
 * @returns {Map<string, {name: string, value: string}[]>} header names are lowercased
 */
function parseHeaderBlocks(text) {
  const blocks = new Map();
  let current = null;
  for (const raw of text.split(/\r?\n/)) {
    const trimmed = raw.trim();
    if (trimmed === '' || trimmed.startsWith('#')) continue;
    if (!/^\s/.test(raw)) {
      current = trimmed;
      if (!blocks.has(current)) blocks.set(current, []);
      continue;
    }
    if (current === null) continue;
    const colon = trimmed.indexOf(':');
    if (colon === -1) continue;
    blocks.get(current).push({
      name: trimmed.slice(0, colon).trim().toLowerCase(),
      value: trimmed.slice(colon + 1).trim(),
    });
  }
  return blocks;
}

/** Returns the single value of a header in the global block, or null after recording a violation. */
function singleGlobalValue(headers, displayName, violations) {
  const values = headers.filter((h) => h.name === displayName.toLowerCase()).map((h) => h.value);
  if (values.length === 0) {
    violations.push(`${displayName} is missing from the ${GLOBAL_BLOCK} block`);
    return null;
  }
  if (values.length > 1) {
    violations.push(`${displayName} appears more than once in the ${GLOBAL_BLOCK} block`);
    return null;
  }
  return values[0];
}

/** Parses a CSP into a map of lowercased directive name to lowercased source list. First occurrence wins, as in browsers. */
function parseCsp(value) {
  const directives = new Map();
  for (const part of value.split(';')) {
    const tokens = part.trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) continue;
    const [name, ...sources] = tokens;
    const key = name.toLowerCase();
    if (!directives.has(key)) directives.set(key, sources.map((s) => s.toLowerCase()));
  }
  return directives;
}

function checkCsp(value, violations) {
  const label = 'Content-Security-Policy';
  const directives = parseCsp(value);

  for (const [name, expected] of REQUIRED_CSP) {
    const found = directives.get(name);
    const expectedText = expected.join(' ');
    if (found === undefined) {
      violations.push(`${label}: ${name} is missing (expected "${expectedText}")`);
    } else if (found.join(' ') !== expectedText) {
      violations.push(`${label}: ${name} must be exactly "${expectedText}" (found "${found.join(' ')}")`);
    }
  }

  for (const [name, sources] of directives) {
    for (const keyword of FORBIDDEN_CSP_KEYWORDS) {
      if (sources.includes(keyword)) {
        violations.push(`${label}: ${keyword} is forbidden (found in ${name})`);
      }
    }
  }
}

function checkHsts(value, violations) {
  const label = 'Strict-Transport-Security';
  const directive = value
    .split(';')
    .map((d) => d.trim())
    .find((d) => d.toLowerCase().startsWith('max-age='));
  const maxAge = directive === undefined ? NaN : Number(directive.slice('max-age='.length));
  if (!Number.isInteger(maxAge) || maxAge < MIN_HSTS_MAX_AGE) {
    violations.push(`${label}: max-age must be at least ${MIN_HSTS_MAX_AGE} (found "${value}")`);
  }
}

function checkPermissionsPolicy(value, violations) {
  const label = 'Permissions-Policy';
  const features = new Map();
  for (const part of value.split(',')) {
    const match = /^([a-z-]+)\s*=\s*(.*)$/i.exec(part.trim());
    if (match) features.set(match[1].toLowerCase(), match[2].trim());
  }
  for (const feature of REQUIRED_PERMISSIONS) {
    const found = features.get(feature);
    if (found !== '()') {
      violations.push(`${label}: ${feature} must be disabled with ${feature}=() (found "${found ?? 'missing'}")`);
    }
  }
}

/** Matches a start tag: name, then attribute text that may contain quoted '>' characters. */
const TAG_RE = /<([a-zA-Z][a-zA-Z0-9-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
const ATTR_RE = /([^\s"'>/=]+)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g;

function checkIndexHtml(html, violations, label = 'index.html') {
  const markup = html.replace(/<!--[\s\S]*?-->/g, '');
  for (const match of markup.matchAll(TAG_RE)) {
    const tag = match[1].toLowerCase();
    const attrNames = [...match[2].matchAll(ATTR_RE)].map((a) => a[1].toLowerCase());

    // A JSON-LD block is data, not code: CSP does not run it and it cannot carry handlers.
    const isJsonLd = /\btype\s*=\s*(["'])application\/ld\+json\1/i.test(match[2]);
    if (tag === 'script' && !attrNames.includes('src') && !isJsonLd) {
      violations.push(`${label}: inline <script> without src is forbidden`);
    }
    if (tag === 'style') {
      violations.push(`${label}: <style> element is forbidden`);
    }
    if (attrNames.includes('style')) {
      violations.push(`${label}: style attribute on <${tag}> is forbidden`);
    }
    for (const name of attrNames) {
      if (name.startsWith('on')) {
        violations.push(`${label}: inline event handler "${name}" on <${tag}> is forbidden`);
      }
    }
  }
}

/**
 * Checks the security headers in a Cloudflare `_headers` file and the built pages.
 * @param {string} indexHtml the built dist/index.html
 * @param {Record<string, string>} [extraPages] more built pages to check, keyed by their path label (for example `pt/index.html`)
 * @returns {string[]} human-readable violations; an empty list means pass
 */
export function checkHeaders(headersText, indexHtml, extraPages = {}) {
  const violations = [];
  const blocks = parseHeaderBlocks(headersText);
  const globalHeaders = blocks.get(GLOBAL_BLOCK) ?? [];

  const csp = singleGlobalValue(globalHeaders, 'Content-Security-Policy', violations);
  if (csp !== null) checkCsp(csp, violations);

  const hsts = singleGlobalValue(globalHeaders, 'Strict-Transport-Security', violations);
  if (hsts !== null) checkHsts(hsts, violations);

  const contentType = singleGlobalValue(globalHeaders, 'X-Content-Type-Options', violations);
  if (contentType !== null && contentType.toLowerCase() !== 'nosniff') {
    violations.push(`X-Content-Type-Options must be "nosniff" (found "${contentType}")`);
  }

  const referrer = singleGlobalValue(globalHeaders, 'Referrer-Policy', violations);
  if (referrer !== null && referrer.toLowerCase() !== 'strict-origin-when-cross-origin') {
    violations.push(`Referrer-Policy must be "strict-origin-when-cross-origin" (found "${referrer}")`);
  }

  const permissions = singleGlobalValue(globalHeaders, 'Permissions-Policy', violations);
  if (permissions !== null) checkPermissionsPolicy(permissions, violations);

  checkIndexHtml(indexHtml, violations);
  for (const [label, html] of Object.entries(extraPages)) checkIndexHtml(html, violations, label);
  return violations;
}

/**
 * Checks that vercel.json sends exactly the same global headers as the Cloudflare `_headers` file,
 * so the policy is identical on either host.
 * @returns {string[]} violations
 */
export function checkVercelMatches(headersText, vercelText) {
  const violations = [];
  let config;
  try {
    config = JSON.parse(vercelText);
  } catch {
    return ['vercel.json is not valid JSON'];
  }
  const rule = (config.headers ?? []).find((entry) => entry.source === '/(.*)');
  if (rule === undefined) return ['vercel.json has no headers rule for "/(.*)"'];
  const fromVercel = new Map(rule.headers.map((h) => [h.key.toLowerCase(), h.value]));
  const fromCloudflare = parseHeaderBlocks(headersText).get(GLOBAL_BLOCK) ?? [];
  for (const { name, value } of fromCloudflare) {
    if (fromVercel.get(name) !== value) {
      violations.push(`vercel.json: ${name} differs from public/_headers`);
    }
    fromVercel.delete(name);
  }
  for (const name of fromVercel.keys()) {
    violations.push(`vercel.json: ${name} is not in public/_headers`);
  }
  return violations;
}

function isMainModule() {
  if (process.argv[1] === undefined) return false;
  try {
    return import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href;
  } catch {
    return false;
  }
}

function runCli() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const inputs = { headers: 'public/_headers', html: 'dist/index.html', htmlPt: 'dist/pt/index.html', vercel: 'vercel.json' };
  const texts = {};
  const problems = [];

  for (const [key, relPath] of Object.entries(inputs)) {
    try {
      texts[key] = readFileSync(join(root, relPath), 'utf8');
    } catch (error) {
      problems.push(`${relPath} could not be read (${error.code ?? error.message})`);
    }
  }

  if (problems.length === 0) {
    problems.push(...checkHeaders(texts.headers, texts.html, { 'pt/index.html': texts.htmlPt }));
    problems.push(...checkVercelMatches(texts.headers, texts.vercel));
  }

  if (problems.length > 0) {
    for (const problem of problems) console.error(`check-headers: ${problem}`);
    process.exitCode = 1;
    return;
  }
  console.log('check-headers: OK (public/_headers, vercel.json, dist/index.html and dist/pt/index.html)');
}

if (isMainModule()) {
  runCli();
}
