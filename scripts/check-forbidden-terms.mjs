import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { closeSync, existsSync, openSync, readFileSync, readSync, realpathSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const HASH_FILE = 'forbidden-terms.sha256';
const LOCKFILE = 'package-lock.json';
const BINARY_SNIFF_BYTES = 8192;
const MAX_TERM_TOKENS = 2;
const HASH_PATTERN = /^[0-9a-f]{64}$/;

/**
 * Normalization shared by hashing and scanning: Unicode NFKC, lowercase, then
 * word tokens made of letters and digits. Everything else, including hyphens
 * and apostrophes, separates tokens ("zz-fake" is the two tokens "zz", "fake").
 */
function tokenize(text) {
  return text.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

function sha256(text) {
  return createHash('sha256').update(text).digest('hex');
}

/**
 * Returns the lowercase hex SHA-256 of the normalized term.
 * Throws on a term with no word characters, and on a term of more than two
 * words: the scanner only compares single tokens and adjacent pairs, so a
 * longer entry would silently never match.
 */
export function hashTerm(term) {
  const tokens = tokenize(term);
  if (tokens.length === 0) throw new Error('The term has no letters or digits.');
  if (tokens.length > MAX_TERM_TOKENS) {
    throw new Error(`The term must be at most ${MAX_TERM_TOKENS} words long.`);
  }
  return sha256(tokens.join(' '));
}

// Identifier-style names hide word boundaries in letter case and digits
// ("ZzAcmeClient", "zzacme2"), so the scanner also splits each word run into
// segments at these boundaries. A word may then be any concatenation of up to
// MAX_SEGMENTS_PER_WORD consecutive segments of one run, or a whole run, so
// "ZzAcmeClient" still contains the single word "zzacme". The cap keeps the
// work linear on long generated strings such as base64 blobs.
const MAX_SEGMENTS_PER_WORD = 4;
const SEGMENT_BOUNDARY = /(?<=\p{Ll})(?=\p{Lu})|(?<=\p{Lu})(?=\p{Lu}\p{Ll})|(?<=\p{L})(?=\p{N})|(?<=\p{N})(?=\p{L})/gu;

/**
 * Splits a line into lowercase segments. `runStart[i]` is true when segment i
 * begins a new alphanumeric run, i.e. a separator (space, hyphen, dot, ...) precedes it.
 */
function segmentLine(line) {
  const segments = [];
  const runStart = [];
  for (const run of line.normalize('NFKC').match(/[\p{L}\p{N}]+/gu) ?? []) {
    let first = true;
    for (const piece of run.replace(SEGMENT_BOUNDARY, ' ').split(' ')) {
      // Lowercasing can introduce a non-word character, which separates tokens
      // exactly as it does when a term is hashed.
      for (const token of piece.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []) {
        segments.push(token);
        runStart.push(first);
        first = false;
      }
    }
  }
  return { segments, runStart };
}

/** True when the line contains a hashed word or adjacent word pair. */
function lineHasForbidden(line, hashes) {
  const { segments, runStart } = segmentLine(line);
  const count = segments.length;
  if (count === 0) return false;

  // runEnd[i]: index of the last segment of the run that contains segment i.
  const runEnd = new Array(count);
  for (let i = count - 1; i >= 0; i -= 1) {
    runEnd[i] = i + 1 < count && !runStart[i + 1] ? runEnd[i + 1] : i;
  }

  // Inclusive end indexes of every word that starts at segment i.
  const wordEnds = (i) => {
    const ends = [];
    const last = Math.min(runEnd[i], i + MAX_SEGMENTS_PER_WORD - 1);
    for (let e = i; e <= last; e += 1) ends.push(e);
    // Only a whole run counts beyond the cap, which keeps long runs linear.
    if (runStart[i] && runEnd[i] > last) ends.push(runEnd[i]);
    return ends;
  };

  for (let i = 0; i < count; i += 1) {
    let word = '';
    let cursor = i;
    for (const end of wordEnds(i)) {
      word += segments.slice(cursor, end + 1).join('');
      cursor = end + 1;
      if (hashes.has(sha256(word))) return true;
      if (end + 1 >= count) continue;
      for (const nextEnd of wordEnds(end + 1)) {
        const next = segments.slice(end + 1, nextEnd + 1).join('');
        if (hashes.has(sha256(`${word} ${next}`))) return true;
      }
    }
  }
  return false;
}

/**
 * Finds lines containing a forbidden word or adjacent word pair, including
 * words written in camelCase, PascalCase or attached to digits.
 * Matching is per line: a term whose two words sit on different lines is not
 * matched. At most one finding is reported per line, and never the matched text.
 * A name glued into one lowercase word is only found if that exact word is listed.
 * @param {string} text
 * @param {ReadonlySet<string>} hashes
 * @returns {{ line: number }[]} line numbers are 1-based
 */
export function findForbidden(text, hashes) {
  const findings = [];
  if (hashes.size === 0) return findings;
  text.split(/\r\n|\r|\n/).forEach((line, index) => {
    if (lineHasForbidden(line, hashes)) findings.push({ line: index + 1 });
  });
  return findings;
}

/**
 * Parses the hash file: blank lines and `#` comments are ignored, every other
 * line must be exactly 64 lowercase hex characters. Errors name the line
 * number only, never the content, so a typo cannot leak or silently disable the guard.
 * @returns {{ hashes: Set<string>, errors: string[] }}
 */
export function parseHashFile(text) {
  const hashes = new Set();
  const errors = [];
  text.split(/\r\n|\r|\n/).forEach((raw, index) => {
    const line = raw.trim();
    if (line === '' || line.startsWith('#')) return;
    if (HASH_PATTERN.test(line)) hashes.add(line);
    else errors.push(`${HASH_FILE}:${index + 1} is not a 64-character lowercase hex hash`);
  });
  return { hashes, errors };
}

function isBinary(path) {
  const fd = openSync(path, 'r');
  try {
    const buffer = Buffer.alloc(BINARY_SNIFF_BYTES);
    const read = readSync(fd, buffer, 0, BINARY_SNIFF_BYTES, 0);
    return buffer.subarray(0, read).includes(0);
  } finally {
    closeSync(fd);
  }
}

/**
 * Scans files for forbidden terms.
 * @param {string[]} files paths relative to `root`
 * @param {ReadonlySet<string>} hashes
 * @param {string} root
 * @returns {string[]} `<file>:<line>` per matching line, and `<file>:path` when the path itself matches
 */
export function scanFiles(files, hashes, root) {
  const findings = [];
  for (const file of files) {
    if (file === HASH_FILE || file === LOCKFILE) continue;
    // File and directory names count too, whatever the file contains. The path
    // is already tracked, so reporting it is fine; the matched text is not.
    if (findForbidden(file, hashes).length > 0) findings.push(`${file}:path`);
    const full = join(root, file);
    if (!existsSync(full) || isBinary(full)) continue;
    for (const { line } of findForbidden(readFileSync(full, 'utf8'), hashes)) {
      findings.push(`${file}:${line}`);
    }
  }
  return findings;
}

function listTrackedFiles(root) {
  const out = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' });
  return out.split('\0').filter((name) => name !== '');
}

function main() {
  const root = process.cwd();
  const hashPath = join(root, HASH_FILE);
  let hashes = new Set();
  if (existsSync(hashPath)) {
    const parsed = parseHashFile(readFileSync(hashPath, 'utf8'));
    if (parsed.errors.length > 0) {
      for (const message of parsed.errors) console.error(message);
      process.exit(1);
    }
    hashes = parsed.hashes;
  } else {
    console.log(`Note: ${HASH_FILE} not found, so there are no forbidden terms to check.`);
  }

  const findings = scanFiles(listTrackedFiles(root), hashes, root);
  if (findings.length > 0) {
    for (const finding of findings) console.error(finding);
    console.error(`Forbidden term found in ${findings.length} place(s). The matched text is never printed.`);
    process.exit(1);
  }
  console.log(`OK: no forbidden terms found (${hashes.size} hashed term(s) checked).`);
}

function isMainModule() {
  if (process.argv[1] === undefined) return false;
  try {
    return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(resolve(process.argv[1]));
  } catch {
    return false;
  }
}

if (isMainModule()) main();
