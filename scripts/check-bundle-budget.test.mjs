import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { checkBudget, measureDist } from './check-bundle-budget.mjs';

const JS_LIMIT = 120 * 1024;
const CSS_LIMIT = 20 * 1024;

describe('checkBudget: JavaScript limit', () => {
  it('passes exactly at the JavaScript limit', () => {
    expect(checkBudget({ jsGzipBytes: JS_LIMIT, cssGzipBytes: 0 })).toEqual([]);
  });

  it('fails one byte over the JavaScript limit', () => {
    const violations = checkBudget({ jsGzipBytes: JS_LIMIT + 1, cssGzipBytes: 0 });
    expect(violations).toHaveLength(1);
    expect(violations[0]).toContain('JavaScript');
  });
});

describe('checkBudget: CSS limit', () => {
  it('passes exactly at the CSS limit', () => {
    expect(checkBudget({ jsGzipBytes: 0, cssGzipBytes: CSS_LIMIT })).toEqual([]);
  });

  it('fails one byte over the CSS limit', () => {
    const violations = checkBudget({ jsGzipBytes: 0, cssGzipBytes: CSS_LIMIT + 1 });
    expect(violations).toHaveLength(1);
    expect(violations[0]).toContain('CSS');
  });
});

describe('checkBudget: both limits', () => {
  it('reports both violations when both are exceeded', () => {
    const violations = checkBudget({ jsGzipBytes: JS_LIMIT + 1, cssGzipBytes: CSS_LIMIT + 1 });
    expect(violations).toHaveLength(2);
  });

  it('passes for zero-sized output', () => {
    expect(checkBudget({ jsGzipBytes: 0, cssGzipBytes: 0 })).toEqual([]);
  });
});

describe('checkBudget: invalid input', () => {
  const invalid = [
    ['a negative JavaScript size', { jsGzipBytes: -1, cssGzipBytes: 0 }],
    ['a negative CSS size', { jsGzipBytes: 0, cssGzipBytes: -1 }],
    ['a NaN JavaScript size', { jsGzipBytes: NaN, cssGzipBytes: 0 }],
    ['an Infinity CSS size', { jsGzipBytes: 0, cssGzipBytes: Infinity }],
  ];

  it.each(invalid)('rejects %s with a violation', (_label, sizes) => {
    const violations = checkBudget(sizes);
    expect(violations.length).toBeGreaterThan(0);
    expect(violations[0]).toMatch(/JavaScript|CSS/);
  });
});

describe('measureDist', () => {
  let root;
  let dist;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'bundle-budget-'));
    dist = join(root, 'dist');
    mkdirSync(join(dist, 'assets'), { recursive: true });
  });

  afterEach(() => {
    rmSync(root, { recursive: true, force: true });
  });

  /** Writes a file under dist and returns its gzip size. */
  function writeAsset(relPath, content) {
    const full = join(dist, relPath);
    mkdirSync(join(full, '..'), { recursive: true });
    writeFileSync(full, content);
    return gzipSync(content).length;
  }

  function writeIndex(html) {
    writeFileSync(join(dist, 'index.html'), html);
  }

  it('counts only the files that index.html references', () => {
    const js = writeAsset('assets/index-a.js', 'console.log("entry");'.repeat(50));
    const css = writeAsset('assets/index-a.css', 'body{color:red}'.repeat(50));
    writeAsset('assets/unused-b.js', 'console.log("unused");'.repeat(500));
    writeIndex(`<!doctype html><html><head>
      <link rel="stylesheet" crossorigin href="/assets/index-a.css">
      <script type="module" crossorigin src="/assets/index-a.js"></script>
    </head><body></body></html>`);

    expect(measureDist(dist)).toEqual({ jsGzipBytes: js, cssGzipBytes: css });
  });

  it('does not count an unreferenced lazy chunk in assets', () => {
    const js = writeAsset('assets/index-a.js', 'entry'.repeat(100));
    writeAsset('assets/three-lazy.js', 'lazy'.repeat(10000));
    writeIndex('<!doctype html><script type="module" src="/assets/index-a.js"></script>');

    const sizes = measureDist(dist);
    expect(sizes.jsGzipBytes).toBe(js);
    expect(sizes.cssGzipBytes).toBe(0);
  });

  it('counts a modulepreload link as initial JavaScript', () => {
    const entry = writeAsset('assets/index-a.js', 'entry'.repeat(100));
    const shared = writeAsset('assets/shared-c.js', 'shared'.repeat(100));
    writeIndex(`<!doctype html>
      <link rel="modulepreload" crossorigin href="/assets/shared-c.js">
      <script type="module" src="/assets/index-a.js"></script>`);

    expect(measureDist(dist).jsGzipBytes).toBe(entry + shared);
  });

  it('resolves relative references inside dist', () => {
    const js = writeAsset('assets/index-a.js', 'entry'.repeat(100));
    writeIndex('<!doctype html><script type="module" src="assets/index-a.js"></script>');

    expect(measureDist(dist).jsGzipBytes).toBe(js);
  });

  it('throws the explicit message when a referenced file is missing', () => {
    writeIndex('<!doctype html><script type="module" src="/assets/missing.js"></script>');

    expect(() => measureDist(dist)).toThrow(
      'index.html references /assets/missing.js, but the file is missing from dist',
    );
  });

  it('rejects an absolute reference that escapes dist', () => {
    writeFileSync(join(root, 'outside.js'), 'outside'.repeat(10));
    writeIndex('<!doctype html><script type="module" src="/../outside.js"></script>');

    expect(() => measureDist(dist)).toThrow(
      'index.html references /../outside.js, which escapes dist',
    );
  });

  it('rejects a relative reference that escapes dist', () => {
    writeFileSync(join(root, 'x.js'), 'outside'.repeat(10));
    writeIndex('<!doctype html><script type="module" src="../x.js"></script>');

    expect(() => measureDist(dist)).toThrow('index.html references ../x.js, which escapes dist');
  });

  it.each([
    ['an https URL', 'https://cdn.example.org/a.js'],
    ['an http URL', 'http://cdn.example.org/a.js'],
    ['a protocol-relative URL', '//cdn.example.org/a.js'],
  ])('rejects %s as external', (_label, url) => {
    writeIndex(`<!doctype html><script type="module" src="${url}"></script>`);

    expect(() => measureDist(dist)).toThrow(`index.html references ${url}, an external URL`);
  });

  it('throws when index.html itself is missing', () => {
    expect(() => measureDist(dist)).toThrow(/index\.html is missing from .*dist; run npm run build first/);
  });

  it.each([
    ['a query string', '/assets/a.js?v=1'],
    ['a fragment', '/assets/a.js#x'],
    ['a query string and a fragment', '/assets/a.js?v=1#x'],
  ])('strips %s before resolving the file', (_label, url) => {
    const js = writeAsset('assets/a.js', 'entry'.repeat(100));
    writeIndex(`<!doctype html><script type="module" src="${url}"></script>`);

    expect(measureDist(dist).jsGzipBytes).toBe(js);
  });

  it('reads a stylesheet link whose href comes before rel', () => {
    const css = writeAsset('assets/a.css', 'body{color:red}'.repeat(50));
    writeIndex('<!doctype html><link href="/assets/a.css" rel="stylesheet">');

    expect(measureDist(dist)).toEqual({ jsGzipBytes: 0, cssGzipBytes: css });
  });

  it('ignores a commented-out script tag', () => {
    const js = writeAsset('assets/a.js', 'entry'.repeat(100));
    writeIndex(`<!doctype html>
      <!-- <script type="module" src="/assets/commented.js"></script> -->
      <script type="module" src="/assets/a.js"></script>`);

    expect(measureDist(dist).jsGzipBytes).toBe(js);
  });

  it('counts a file referenced twice only once', () => {
    const js = writeAsset('assets/a.js', 'entry'.repeat(100));
    writeIndex(`<!doctype html>
      <link rel="modulepreload" href="/assets/a.js">
      <script type="module" src="/assets/a.js"></script>
      <script type="module" src="/assets/a.js?v=2"></script>`);

    expect(measureDist(dist).jsGzipBytes).toBe(js);
  });
});
