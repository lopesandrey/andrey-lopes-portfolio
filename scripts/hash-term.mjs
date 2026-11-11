import { hashTerm } from './check-forbidden-terms.mjs';

const term = process.argv[2];

// Exactly one argument: extra arguments would otherwise be dropped silently
// and only the first word hashed. The usage text never echoes the term.
if (process.argv.length !== 3 || term.trim() === '') {
  console.error('Usage: node scripts/hash-term.mjs "<term>" (exactly one argument, quoted)');
  process.exit(1);
}

try {
  console.log(hashTerm(term));
} catch (error) {
  // The message never includes the term itself.
  console.error(`Cannot hash the term: ${error.message}`);
  process.exit(1);
}
