import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { hashTerm } from './check-forbidden-terms.mjs';

const SCRIPT = new URL('./hash-term.mjs', import.meta.url).pathname;
// Made-up term; it is not a real employer, client or tool name.
const TERM = 'zorblaxian quuxfleet';

function run(args) {
  try {
    const stdout = execFileSync(process.execPath, [SCRIPT, ...args], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return { status: 0, stdout, stderr: '' };
  } catch (error) {
    return { status: error.status, stdout: error.stdout ?? '', stderr: error.stderr ?? '' };
  }
}

describe('hash-term', () => {
  it('exits 1 with a usage message when no argument is given', () => {
    const result = run([]);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Usage');
    expect(result.stdout).toBe('');
  });

  it('exits 1 for an empty argument', () => {
    const result = run(['']);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Usage');
    expect(result.stdout).toBe('');
  });

  it('exits 1 for two arguments instead of hashing only the first', () => {
    const [first, second] = TERM.split(' ');
    const result = run([first, second]);
    expect(result.status).toBe(1);
    expect(result.stdout).toBe('');
    expect(result.stderr).not.toContain(first);
    expect(result.stderr).not.toContain(second);
  });

  it('prints only the hash and a newline for one valid argument', () => {
    const result = run([TERM]);
    expect(result.status).toBe(0);
    expect(result.stdout).toBe(`${hashTerm(TERM)}\n`);
    expect(result.stdout).toMatch(/^[0-9a-f]{64}\n$/);
    expect(result.stderr).toBe('');
  });

  it('never prints the term on any failure path', () => {
    const tooLong = 'alpha beta gamma delta';
    const failures = [run([tooLong]), run([TERM, 'extra']), run(['   '])];
    for (const result of failures) {
      expect(result.status).toBe(1);
      expect(result.stdout + result.stderr).not.toContain('alpha');
      expect(result.stdout + result.stderr).not.toContain(TERM);
    }
  });
});
