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

/**
 * Finds lines containing a forbidden word or adjacent word pair.
 * Matching is per line: a term whose two words sit on different lines is not
 * matched. At most one finding is reported per line, and never the matched text.
 * @param {string} text
 * @param {ReadonlySet<string>} hashes
 * @returns {{ line: number }[]} line numbers are 1-based
 */
export function findForbidden(text, hashes) {
  const findings = [];
  if (hashes.size === 0) return findings;
  const lines = text.split(/\r\n|\r|\n/);
  for (let index = 0; index < lines.length; index += 1) {
    const tokens = tokenize(lines[index]);
    let hit = false;
    for (let i = 0; i < tokens.length && !hit; i += 1) {
      if (hashes.has(sha256(tokens[i]))) hit = true;
      else if (i + 1 < tokens.length && hashes.has(sha256(`${tokens[i]} ${tokens[i + 1]}`))) hit = true;
    }
    if (hit) findings.push({ line: index + 1 });
  }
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
 * @returns {string[]} one `<file>:<line>` entry per finding
 */
export function scanFiles(files, hashes, root) {
  const findings = [];
  for (const file of files) {
    if (file === HASH_FILE || file === LOCKFILE) continue;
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
