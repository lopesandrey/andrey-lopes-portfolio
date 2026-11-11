import { hashTerm } from './check-forbidden-terms.mjs';

const term = process.argv[2];

if (term === undefined || term.trim() === '') {
  console.error('Usage: node scripts/hash-term.mjs "<term>"');
  process.exit(1);
}

try {
  console.log(hashTerm(term));
} catch (error) {
  // The message never includes the term itself.
  console.error(`Cannot hash the term: ${error.message}`);
  process.exit(1);
}
