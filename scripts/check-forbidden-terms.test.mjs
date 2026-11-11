import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';
import { findForbidden, hashTerm, parseHashFile } from './check-forbidden-terms.mjs';

const SINGLE = 'zzfakeinternalname';
const PAIR = 'zzfake pairname';
const HASHES = new Set([hashTerm(SINGLE), hashTerm(PAIR)]);

describe('hashTerm', () => {
  it('returns a lowercase 64-character hex digest', () => {
    expect(hashTerm(SINGLE)).toMatch(/^[0-9a-f]{64}$/);
  });

  it('ignores case, punctuation and repeated whitespace', () => {
    expect(hashTerm('  ZZFake,   PairName! ')).toBe(hashTerm(PAIR));
  });

  it('throws on a term of more than two words, which could never match', () => {
    expect(() => hashTerm('zz fake pair name')).toThrow();
  });

  it('normalizes fullwidth letters with NFKC', () => {
    expect(hashTerm('ｚｚｆａｋｅｉｎｔｅｒｎａｌｎａｍｅ')).toBe(hashTerm(SINGLE));
  });

  it('throws on a term with no word characters', () => {
    expect(() => hashTerm('  !!  ')).toThrow();
  });
});

describe('findForbidden', () => {
  it('finds a single term with its 1-based line number', () => {
    const text = `first line\nsecond ${SINGLE} line\nthird line`;
    expect(findForbidden(text, HASHES)).toEqual([{ line: 2 }]);
  });

  it('ignores case and surrounding punctuation', () => {
    expect(findForbidden('ZZFakeInternalName!', HASHES)).toEqual([{ line: 1 }]);
    expect(findForbidden('("zzfakeinternalname"),', HASHES)).toEqual([{ line: 1 }]);
  });

  it('treats a hyphen as a token separator, so a hyphenated split is not the term', () => {
    expect(findForbidden('zz-fakeinternalname', HASHES)).toEqual([]);
    expect(findForbidden('zzfake-internalname', HASHES)).toEqual([]);
  });

  it('finds a two-word term as an adjacent pair', () => {
    expect(findForbidden('see ZzFake, PairName here', HASHES)).toEqual([{ line: 1 }]);
  });

  it('does not match the same two words separated by a third word', () => {
    const pairHashes = new Set([hashTerm('zz fake')]);
    expect(findForbidden('zz other fake', pairHashes)).toEqual([]);
  });

  it('does not match a term spanning two lines', () => {
    const pairHashes = new Set([hashTerm('zz fake')]);
    expect(findForbidden('zz\nfake', pairHashes)).toEqual([]);
  });

  it('returns an empty list for clean text', () => {
    expect(findForbidden('nothing to see here\nat all', HASHES)).toEqual([]);
  });

  it('returns one finding for two hits on the same line', () => {
    expect(findForbidden(`${SINGLE} and again ${SINGLE}`, HASHES)).toEqual([{ line: 1 }]);
  });

  it('reports each matching line separately and counts CRLF lines correctly', () => {
    const text = `${SINGLE}\r\nclean\r\n${SINGLE}`;
    expect(findForbidden(text, HASHES)).toEqual([{ line: 1 }, { line: 3 }]);
  });

  it('matches after Unicode normalization of fullwidth letters', () => {
    expect(findForbidden('ｚｚｆａｋｅｉｎｔｅｒｎａｌｎａｍｅ', HASHES)).toEqual([{ line: 1 }]);
  });

  it('finds nothing when the hash set is empty', () => {
    expect(findForbidden(SINGLE, new Set())).toEqual([]);
  });
});

describe('parseHashFile', () => {
  const GOOD = 'a'.repeat(64);

  it('accepts blank lines, comments and valid hashes', () => {
    const result = parseHashFile(`# comment\n\n${GOOD}\n   \n# another\n`);
    expect(result.errors).toEqual([]);
    expect([...result.hashes]).toEqual([GOOD]);
  });

  it('accepts an empty file and a comment-only file', () => {
    expect(parseHashFile('').errors).toEqual([]);
    expect(parseHashFile('# only a comment\n').hashes.size).toBe(0);
  });

  it('rejects a 63-character line and reports only the line number', () => {
    const short = 'b'.repeat(63);
    const result = parseHashFile(`# c\n${short}\n`);
    expect(result.errors).toEqual(['forbidden-terms.sha256:2 is not a 64-character lowercase hex hash']);
    expect(result.errors.join('\n')).not.toContain(short);
  });

  it('rejects a non-hex line', () => {
    const bad = `${'c'.repeat(63)}g`;
    const result = parseHashFile(`${GOOD}\n${bad}`);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toContain(':2 ');
    expect(result.errors[0]).not.toContain(bad);
  });

  it('rejects an uppercase hex line', () => {
    const upper = 'A'.repeat(64);
    const result = parseHashFile(upper);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toContain(':1 ');
    expect(result.errors[0]).not.toContain(upper);
  });
});

describe('check-forbidden-terms CLI', () => {
  const scriptPath = join(dirname(fileURLToPath(import.meta.url)), 'check-forbidden-terms.mjs');
  const roots = [];

  function makeRepo(files) {
    const cwd = mkdtempSync(join(tmpdir(), 'forbidden-terms-'));
    roots.push(cwd);
    execFileSync('git', ['init', '--quiet'], { cwd });
    for (const [name, content] of Object.entries(files)) {
      const full = join(cwd, name);
      mkdirSync(dirname(full), { recursive: true });
      writeFileSync(full, content);
    }
    execFileSync('git', ['add', '--all'], { cwd });
    return cwd;
  }

  function run(cwd) {
    try {
      const stdout = execFileSync('node', [scriptPath], { cwd, encoding: 'utf8', stdio: 'pipe' });
      return { status: 0, output: stdout };
    } catch (error) {
      return { status: error.status, output: `${error.stdout}${error.stderr}` };
    }
  }

  afterAll(() => {
    for (const root of roots) rmSync(root, { recursive: true, force: true });
  });

  it('exits 1, names file:line and never prints the term when a tracked file matches', () => {
    const cwd = makeRepo({
      'forbidden-terms.sha256': `# test list\n${hashTerm(SINGLE)}\n`,
      'notes.txt': `clean\nhere is ${SINGLE} on line two\n`,
    });
    const result = run(cwd);
    expect(result.status).toBe(1);
    expect(result.output).toContain('notes.txt:2');
    expect(result.output).not.toContain(SINGLE);
  });

  it('exits 0 for a clean repository', () => {
    const cwd = makeRepo({
      'forbidden-terms.sha256': `${hashTerm(SINGLE)}\n`,
      'notes.txt': 'nothing forbidden here\n',
    });
    const result = run(cwd);
    expect(result.status).toBe(0);
  });

  it('exits 1 on a malformed hash file without printing its content', () => {
    const bad = 'not-a-hash-zzfakeinternalname';
    const cwd = makeRepo({ 'forbidden-terms.sha256': `${bad}\n`, 'notes.txt': 'clean\n' });
    const result = run(cwd);
    expect(result.status).toBe(1);
    expect(result.output).toContain('forbidden-terms.sha256:1');
    expect(result.output).not.toContain(bad);
  });

  it('treats a missing hash file as no terms and skips binary files', () => {
    const cwd = makeRepo({ 'notes.txt': `${SINGLE}\n` });
    expect(run(cwd).status).toBe(0);
  });

  it('skips binary files and the lockfile', () => {
    const cwd = makeRepo({
      'forbidden-terms.sha256': `${hashTerm(SINGLE)}\n`,
      'image.bin': `\u0000\u0001 ${SINGLE}`,
      'package-lock.json': `{"name":"${SINGLE}"}\n`,
    });
    expect(run(cwd).status).toBe(0);
  });
});
