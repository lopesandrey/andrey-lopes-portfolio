import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SOURCES = { en: 'content/about-andrey.en.md', pt: 'content/about-andrey.pt.md' };
export const OUTPUT = 'src/demo/corpus.ts';

const NOTE_HEADING = /^## (.+?) \{#([a-z0-9-]+)\}\s*$/;

/**
 * Splits a knowledge-base document into notes. Each `## Title {#id}` heading
 * starts a note; its paragraphs are joined into one line of text. Any other
 * heading (`#`, or `##` without an id) ends the current note.
 */
export function parseNotes(markdown) {
  const notes = [];
  let current = null;
  for (const raw of markdown.split('\n')) {
    const line = raw.trim();
    const heading = NOTE_HEADING.exec(line);
    if (heading) {
      current = { id: heading[2], title: heading[1], lines: [] };
      notes.push(current);
    } else if (line.startsWith('#')) {
      current = null;
    } else if (current && line !== '') {
      current.lines.push(line);
    }
  }
  return notes.map(({ id, title, lines }) => {
    const text = lines.join(' ').replace(/\s+/g, ' ').trim();
    if (text === '') throw new Error(`Note "${id}" has no text`);
    return { id, title, text };
  });
}

/** Throws unless both languages have the same note ids in the same order. */
export function assertSameIds(en, pt) {
  const enIds = en.map((note) => note.id).join(',');
  const ptIds = pt.map((note) => note.id).join(',');
  if (enIds !== ptIds) throw new Error(`Note ids differ between languages:\nen: ${enIds}\npt: ${ptIds}`);
  if (new Set(en.map((note) => note.id)).size !== en.length) throw new Error('Duplicate note id');
}

export function renderCorpus(en, pt) {
  assertSameIds(en, pt);
  const list = (notes) => JSON.stringify(notes, null, 2).replace(/\n/g, '\n  ');
  return `// Generated from ${SOURCES.en} and ${SOURCES.pt}
// by scripts/build-notes.mjs. Edit those files and run \`npm run build:notes\`.
export type NoteLocale = 'en' | 'pt'

export interface Note {
  id: string
  title: string
  text: string
}

export const NOTES_BY_LOCALE: Record<NoteLocale, readonly Note[]> = {
  en: ${list(en)},
  pt: ${list(pt)},
}

export const NOTES: readonly Note[] = NOTES_BY_LOCALE.en

export function notesFor(locale: NoteLocale): readonly Note[] {
  return NOTES_BY_LOCALE[locale]
}
`;
}

export function buildCorpus(root) {
  const read = (path) => parseNotes(readFileSync(resolve(root, path), 'utf8'));
  return renderCorpus(read(SOURCES.en), read(SOURCES.pt));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = resolve(fileURLToPath(import.meta.url), '../..');
  writeFileSync(resolve(root, OUTPUT), buildCorpus(root));
  console.log(`build-notes: wrote ${OUTPUT}`);
}
