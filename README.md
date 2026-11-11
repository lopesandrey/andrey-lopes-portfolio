# portfolio

A personal portfolio site built with React, Vite and TypeScript.

## Setup

```sh
npm ci
git config core.hooksPath .githooks
```

## Guards

A pre-commit hook runs the forbidden-terms check and, when installed, gitleaks on the staged changes. CI runs both over the full history.

The forbidden terms are never stored in the repository, only their SHA-256 hashes. Add a term privately with:

```sh
node scripts/hash-term.mjs "<term>" >> forbidden-terms.sha256
```
