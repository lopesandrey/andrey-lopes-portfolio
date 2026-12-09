import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { checkHeaders } from './check-headers.mjs';

const EMPTY_HTML = '<!doctype html><html><body></body></html>';

const CLEAN_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="stylesheet" crossorigin href="/assets/index-4TZmxVmy.css">
    <script type="module" crossorigin src="/assets/index-7YFoC9D0.js"></script>
  </head>
  <body><div id="root"></div></body>
</html>`;

const GOOD_DIRECTIVES = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "font-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'none'",
];

const GOOD_HEADERS = {
  'Content-Security-Policy': GOOD_DIRECTIVES.join('; '),
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
};

/** CSP with one directive removed. */
function cspWithout(name) {
  return GOOD_DIRECTIVES.filter((d) => d.split(' ')[0] !== name).join('; ');
}

/** CSP with one directive replaced by `replacement`. */
function cspReplacing(name, replacement) {
  return GOOD_DIRECTIVES.map((d) => (d.split(' ')[0] === name ? replacement : d)).join('; ');
}

/** Builds a _headers file under `path`. A null override removes that header. */
function headersFile(overrides = {}, path = '/*') {
  const entries = { ...GOOD_HEADERS, ...overrides };
  const lines = [path];
  for (const [name, value] of Object.entries(entries)) {
    if (value !== null) lines.push(`  ${name}: ${value}`);
  }
  return lines.join('\n') + '\n';
}

describe('checkHeaders: compliant headers', () => {
  it('accepts a compliant _headers file and a clean HTML page', () => {
    expect(checkHeaders(headersFile(), CLEAN_HTML)).toEqual([]);
  });

  it('treats header names case-insensitively', () => {
    const lowered = Object.entries(GOOD_HEADERS)
      .map(([name, value]) => `  ${name.toLowerCase()}: ${value}`)
      .join('\n');
    expect(checkHeaders(`/*\n${lowered}\n`, EMPTY_HTML)).toEqual([]);
  });
});

describe('checkHeaders: missing required headers', () => {
  const cases = [
    ['Content-Security-Policy', 'Content-Security-Policy'],
    ['Strict-Transport-Security', 'Strict-Transport-Security'],
    ['X-Content-Type-Options', 'X-Content-Type-Options'],
    ['Referrer-Policy', 'Referrer-Policy'],
    ['Permissions-Policy', 'Permissions-Policy'],
  ];

  it.each(cases)('flags a missing %s', (header, expected) => {
    const violations = checkHeaders(headersFile({ [header]: null }), EMPTY_HTML);
    expect(violations).toHaveLength(1);
    expect(violations[0]).toContain(expected);
  });
});

describe('checkHeaders: missing CSP directives', () => {
  const directives = ['default-src', 'script-src', 'base-uri', 'form-action', 'frame-ancestors'];

  it.each(directives)('flags a CSP without %s', (name) => {
    const violations = checkHeaders(
      headersFile({ 'Content-Security-Policy': cspWithout(name) }),
      EMPTY_HTML,
    );
    expect(violations).toHaveLength(1);
    expect(violations[0]).toContain(name);
  });
});

describe('checkHeaders: weakened values', () => {
  const cases = [
    [
      "'unsafe-inline' added to script-src",
      { 'Content-Security-Policy': cspReplacing('script-src', "script-src 'self' 'unsafe-inline'") },
      'unsafe-inline',
    ],
    [
      "'unsafe-inline' added to style-src",
      { 'Content-Security-Policy': cspReplacing('style-src', "style-src 'self' 'unsafe-inline'") },
      'unsafe-inline',
    ],
    [
      "'unsafe-inline' added to default-src",
      { 'Content-Security-Policy': cspReplacing('default-src', "default-src 'self' 'unsafe-inline'") },
      'unsafe-inline',
    ],
    [
      "'unsafe-eval' added to script-src",
      { 'Content-Security-Policy': cspReplacing('script-src', "script-src 'self' 'unsafe-eval'") },
      'unsafe-eval',
    ],
    [
      'frame-ancestors *',
      { 'Content-Security-Policy': cspReplacing('frame-ancestors', 'frame-ancestors *') },
      'frame-ancestors',
    ],
    [
      'HSTS max-age below one year',
      { 'Strict-Transport-Security': 'max-age=100' },
      'max-age',
    ],
    [
      'wrong Referrer-Policy',
      { 'Referrer-Policy': 'no-referrer' },
      'Referrer-Policy',
    ],
    [
      'X-Content-Type-Options other than nosniff',
      { 'X-Content-Type-Options': 'sniff' },
      'X-Content-Type-Options',
    ],
    [
      'Permissions-Policy without camera',
      { 'Permissions-Policy': 'microphone=(), geolocation=(), payment=()' },
      'camera',
    ],
    [
      'Permissions-Policy allowing camera for self',
      { 'Permissions-Policy': 'camera=(self), microphone=(), geolocation=(), payment=()' },
      'camera',
    ],
  ];

  it.each(cases)('flags %s', (_label, overrides, keyword) => {
    const violations = checkHeaders(headersFile(overrides), EMPTY_HTML);
    expect(violations.length).toBeGreaterThan(0);
    expect(violations.some((v) => v.includes(keyword))).toBe(true);
  });
});

describe('checkHeaders: parsing edge cases', () => {
  it('uses the first occurrence of a duplicated CSP directive, as browsers do', () => {
    const csp = `${GOOD_DIRECTIVES.join('; ')}; script-src 'self' 'unsafe-eval'`;
    expect(checkHeaders(headersFile({ 'Content-Security-Policy': csp }), EMPTY_HTML)).toEqual([]);

    const first = GOOD_DIRECTIVES.join('; ').replace("script-src 'self'", "script-src 'self' https://a.example");
    const violations = checkHeaders(
      headersFile({ 'Content-Security-Policy': `${first}; script-src 'self'` }),
      EMPTY_HTML,
    );
    expect(violations).toHaveLength(1);
    expect(violations[0]).toContain('script-src must be exactly');
  });

  it('treats Content-Security-Policy-Report-Only as a missing CSP', () => {
    const violations = checkHeaders(
      headersFile({
        'Content-Security-Policy': null,
        'Content-Security-Policy-Report-Only': GOOD_DIRECTIVES.join('; '),
      }),
      EMPTY_HTML,
    );
    expect(violations).toEqual(['Content-Security-Policy is missing from the /* block']);
  });

  it('allows a JSON-LD data block but not other inline script types or a handler on it', () => {
    const page = (script) => `<!doctype html><html><head>${script}</head><body></body></html>`;
    expect(checkHeaders(headersFile(), page('<script type="application/ld+json">{"@type":"Person"}</script>'))).toEqual([]);
    expect(checkHeaders(headersFile(), page('<script type="text/plain">x</script>'))).toEqual([
      'index.html: inline <script> without src is forbidden',
    ]);
    expect(checkHeaders(headersFile(), page('<script type="application/ld+json" onerror="x()">{}</script>'))).toEqual([
      'index.html: inline event handler "onerror" on <script> is forbidden',
    ]);
  });

  it('flags an uppercase <SCRIPT> without src as an inline script', () => {
    const html = '<!doctype html><html><body><SCRIPT>alert(1)</SCRIPT></body></html>';
    expect(checkHeaders(headersFile(), html)).toEqual([
      'index.html: inline <script> without src is forbidden',
    ]);
  });

  it("matches CSP keywords case-insensitively ('UNSAFE-INLINE')", () => {
    const violations = checkHeaders(
      headersFile({
        'Content-Security-Policy': cspReplacing('script-src', "script-src 'self' 'UNSAFE-INLINE'"),
      }),
      EMPTY_HTML,
    );
    expect(violations).toContain("Content-Security-Policy: 'unsafe-inline' is forbidden (found in script-src)");
  });

  it('accepts CRLF line endings in the _headers file', () => {
    const crlf = headersFile().replace(/\n/g, '\r\n');
    expect(crlf).toContain('\r\n');
    expect(checkHeaders(crlf, EMPTY_HTML)).toEqual([]);
  });

  it('flags HSTS without a max-age directive', () => {
    const violations = checkHeaders(
      headersFile({ 'Strict-Transport-Security': 'includeSubDomains' }),
      EMPTY_HTML,
    );
    expect(violations).toHaveLength(1);
    expect(violations[0]).toContain('Strict-Transport-Security: max-age must be at least');
  });
});

describe('checkHeaders: header placement and matching', () => {
  it('flags every required header that appears only under another path block', () => {
    const violations = checkHeaders(headersFile({}, '/index.html'), EMPTY_HTML);
    expect(violations).toHaveLength(5);
    for (const name of Object.keys(GOOD_HEADERS)) {
      expect(violations.some((v) => v.includes(name))).toBe(true);
    }
  });

  it('flags a header that is present only under a non-/* block', () => {
    const text = headersFile({ 'Strict-Transport-Security': null }) +
      '/api/*\n  Strict-Transport-Security: max-age=31536000; includeSubDomains\n';
    const violations = checkHeaders(text, EMPTY_HTML);
    expect(violations).toHaveLength(1);
    expect(violations[0]).toContain('Strict-Transport-Security');
  });

  it('flags a required header that appears twice in the /* block', () => {
    const text = headersFile() + '  Referrer-Policy: strict-origin-when-cross-origin\n';
    const violations = checkHeaders(text, EMPTY_HTML);
    expect(violations).toHaveLength(1);
    expect(violations[0]).toContain('more than once');
  });

  it('does not treat xscript-src as script-src', () => {
    const violations = checkHeaders(
      headersFile({ 'Content-Security-Policy': cspReplacing('script-src', "xscript-src 'self'") }),
      EMPTY_HTML,
    );
    expect(violations).toHaveLength(1);
    expect(violations[0]).toContain('script-src');
  });
});

describe('checkHeaders: index.html', () => {
  const forbidden = [
    ['an inline script', '<script>alert(1)</script>', 'inline <script>'],
    ['an inline module script', '<script type="module">import "./x.js"</script>', 'inline <script>'],
    ['a script with only data-src', '<script data-src="/x.js"></script>', 'inline <script>'],
    ['an inline style element', '<style>body{color:red}</style>', '<style>'],
    ['a style attribute', '<div style="color:red"></div>', 'style attribute'],
    ['an onclick attribute', '<button onclick="go()">x</button>', 'onclick'],
    ['an onerror attribute', '<img src="/a.png" onerror="x()">', 'onerror'],
  ];

  it.each(forbidden)('flags %s', (_label, body, keyword) => {
    const html = `<!doctype html><html><body>${body}</body></html>`;
    const violations = checkHeaders(headersFile(), html);
    expect(violations).toHaveLength(1);
    expect(violations[0]).toContain(keyword);
  });

  it('accepts external scripts and stylesheets', () => {
    expect(checkHeaders(headersFile(), CLEAN_HTML)).toEqual([]);
  });

  it('ignores forbidden markup inside HTML comments', () => {
    const html = '<!doctype html><html><body><!-- <script>x()</script> --></body></html>';
    expect(checkHeaders(headersFile(), html)).toEqual([]);
  });
});

describe('checkHeaders: extra pages', () => {
  const page = (body) => `<!doctype html><html><body>${body}</body></html>`;

  it('accepts clean extra pages', () => {
    expect(checkHeaders(headersFile(), CLEAN_HTML, { 'pt/index.html': CLEAN_HTML })).toEqual([]);
  });

  it('flags a violation in an extra page and names the page', () => {
    expect(checkHeaders(headersFile(), CLEAN_HTML, { 'pt/index.html': page('<script>x()</script>') })).toEqual([
      'pt/index.html: inline <script> without src is forbidden',
    ]);
    expect(checkHeaders(headersFile(), CLEAN_HTML, { 'pt/index.html': page('<b onclick="x()">y</b>') })).toEqual([
      'pt/index.html: inline event handler "onclick" on <b> is forbidden',
    ]);
  });

  it('still names index.html for the main page', () => {
    expect(checkHeaders(headersFile(), page('<style>a{}</style>'), { 'pt/index.html': CLEAN_HTML })).toEqual([
      'index.html: <style> element is forbidden',
    ]);
  });
});

describe('checkHeaders: the real public/_headers file', () => {
  it('passes against an empty page', () => {
    const text = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
    expect(checkHeaders(text, EMPTY_HTML)).toEqual([]);
  });
});
