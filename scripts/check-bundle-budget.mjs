import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';

const KB = 1024;

/** Gzip budgets for the initial page load. Files loaded lazily are not counted. */
export const BUDGET = Object.freeze({
  jsGzipBytes: 120 * KB,
  cssGzipBytes: 20 * KB,
});

/**
 * Checks measured gzip sizes against the budget.
 * Exactly at a limit passes; one byte over fails. Invalid sizes are violations.
 * @param {{ jsGzipBytes: number, cssGzipBytes: number }} sizes
 * @returns {string[]} human-readable violations; an empty list means pass
 */
export function checkBudget(sizes) {
  const violations = [];
  checkOne('Initial JavaScript', sizes.jsGzipBytes, BUDGET.jsGzipBytes, violations);
  checkOne('CSS', sizes.cssGzipBytes, BUDGET.cssGzipBytes, violations);
  return violations;
}

function checkOne(label, bytes, limit, violations) {
  if (!Number.isFinite(bytes) || bytes < 0) {
    violations.push(`${label} size must be a finite, non-negative number of bytes (found ${bytes})`);
    return;
  }
  if (bytes > limit) {
    violations.push(`${label} is ${bytes} bytes gzip, over the budget of ${limit} bytes (${limit / KB} KB)`);
  }
}

/** Matches a script or link start tag; attribute text may contain quoted '>' characters. */
const TAG_RE = /<(script|link)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;
const ATTR_RE = /([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

/** Returns the attributes of a tag as a map of lowercased name to value (first occurrence wins). */
function parseAttributes(text) {
  const attrs = new Map();
  for (const match of text.matchAll(ATTR_RE)) {
    const name = match[1].toLowerCase();
    if (attrs.has(name)) continue;
    attrs.set(name, match[2] ?? match[3] ?? match[4] ?? '');
  }
  return attrs;
}

/**
 * Lists the files index.html loads on first paint.
 * JavaScript: <script src> and <link rel="modulepreload">. CSS: <link rel="stylesheet">.
 * @returns {{ kind: 'js' | 'css', url: string }[]}
 */
function listInitialReferences(html) {
  const markup = html.replace(/<!--[\s\S]*?-->/g, '');
  const references = [];
  for (const match of markup.matchAll(TAG_RE)) {
    const tag = match[1].toLowerCase();
    const attrs = parseAttributes(match[2]);
    const rel = (attrs.get('rel') ?? '').toLowerCase().split(/\s+/);
    if (tag === 'script' && attrs.has('src')) {
      references.push({ kind: 'js', url: attrs.get('src') });
    } else if (tag === 'link' && attrs.has('href') && rel.includes('modulepreload')) {
      references.push({ kind: 'js', url: attrs.get('href') });
    } else if (tag === 'link' && attrs.has('href') && rel.includes('stylesheet')) {
      references.push({ kind: 'css', url: attrs.get('href') });
    }
  }
  return references;
}

/**
 * Maps a URL from index.html to a file path inside distDir.
 * Throws for external URLs and for any path that escapes distDir.
 */
function resolveReference(distDir, url) {
  const path = url.split(/[?#]/)[0];
  if (path.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(path)) {
    throw new Error(`index.html references ${url}, an external URL; only files in dist are measured`);
  }
  const relative = path.replace(/^\/+/, '');
  const target = resolve(distDir, relative);
  if (relative === '' || !target.startsWith(distDir + sep)) {
    throw new Error(`index.html references ${url}, which escapes dist`);
  }
  return target;
}

/**
 * Measures the gzip size of the initial JavaScript and CSS of a built dist folder.
 * Only the files that dist/index.html references are counted.
 * @param {string} distDir path to the built dist folder
 * @returns {{ jsGzipBytes: number, cssGzipBytes: number }}
 * @throws {Error} when index.html is missing, a reference is external or escapes dist, or a referenced file is missing
 */
export function measureDist(distDir) {
  const base = resolve(distDir);
  const indexPath = join(base, 'index.html');
  if (!existsSync(indexPath)) {
    throw new Error(`index.html is missing from ${base}; run npm run build first`);
  }

  const kinds = new Map();
  for (const { kind, url } of listInitialReferences(readFileSync(indexPath, 'utf8'))) {
    const target = resolveReference(base, url);
    if (kinds.has(target)) continue;
    if (!existsSync(target) || !statSync(target).isFile()) {
      throw new Error(`index.html references ${url}, but the file is missing from dist`);
    }
    kinds.set(target, kind);
  }

  const totals = { jsGzipBytes: 0, cssGzipBytes: 0 };
  for (const [target, kind] of kinds) {
    const gzipBytes = gzipSync(readFileSync(target)).length;
    if (kind === 'js') totals.jsGzipBytes += gzipBytes;
    else totals.cssGzipBytes += gzipBytes;
  }
  return totals;
}

function isMainModule() {
  if (process.argv[1] === undefined) return false;
  try {
    return import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href;
  } catch {
    return false;
  }
}

function formatKb(bytes) {
  return `${(bytes / KB).toFixed(1)} KB`;
}

function runCli() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  let sizes;
  let problems;
  try {
    sizes = measureDist(join(root, 'dist'));
    problems = checkBudget(sizes);
  } catch (error) {
    problems = [error.message];
  }

  if (sizes !== undefined) {
    console.log(
      `check-budget: initial JavaScript ${formatKb(sizes.jsGzipBytes)} gzip (budget ${formatKb(BUDGET.jsGzipBytes)}), ` +
        `CSS ${formatKb(sizes.cssGzipBytes)} gzip (budget ${formatKb(BUDGET.cssGzipBytes)})`,
    );
  }

  if (problems.length > 0) {
    for (const problem of problems) console.error(`check-budget: ${problem}`);
    process.exitCode = 1;
    return;
  }
  console.log('check-budget: OK (initial JavaScript and CSS are within budget)');
}

if (isMainModule()) {
  runCli();
}
