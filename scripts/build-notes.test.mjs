import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { assertSameIds, buildCorpus, OUTPUT, parseNotes } from './build-notes.mjs';

const root = resolve(fileURLToPath(import.meta.url), '../..');

describe('parseNotes', () => {
  it('turns each id heading into one note and skips other headings', () => {
    const notes = parseNotes('# Part\n\nintro\n\n## First {#one}\n\nline a\nline b\n\n## Second {#two}\n\ntext\n# Next part\nignored');
    expect(notes).toEqual([
      { id: 'one', title: 'First', text: 'line a line b' },
      { id: 'two', title: 'Second', text: 'text' },
    ]);
  });

  it('rejects a note without text', () => {
    expect(() => parseNotes('## Empty {#empty}\n\n# Next')).toThrow(/no text/);
  });
});

describe('assertSameIds', () => {
  it('rejects languages that disagree', () => {
    expect(() => assertSameIds([{ id: 'a' }], [{ id: 'b' }])).toThrow(/differ/);
  });
});

describe('generated corpus', () => {
  it('matches the knowledge-base documents (run npm run build:notes)', () => {
    expect(readFileSync(resolve(root, OUTPUT), 'utf8')).toBe(buildCorpus(root));
  });
});
