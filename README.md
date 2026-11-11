# portfolio

A recruiter-focused creative portfolio, built with React, TypeScript and Vite.
It is currently a static shell with a browser-aware intro: the page adapts its
greeting and layout to the visitor's browser, without any server-side logic.

## Privacy

The page reads only: language, time zone, local time, viewport size and pointer
type, color scheme, reduced-motion preference, the referrer's host, and an
optional `?for=` greeting parameter. All of this is read and used in the browser.

Nothing about the visitor is sent anywhere. The site makes no network requests
for visitor data, sets no cookies, and runs no analytics.

## Run it

```sh
npm ci
npm run dev      # local development server
npm run check    # the full local gate (see below)
npm run build    # production build into dist/
```

Node 22 is expected (see `.nvmrc` and the `engines` field in `package.json`).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Build the production site into `dist/`. |
| `npm run typecheck` | Run TypeScript in strict mode without emitting files. |
| `npm run lint` | Run ESLint over the repository. |
| `npm test` | Run the Vitest suites (jsdom for `src/`, node for `scripts/`). |
| `npm run check:headers` | Verify `public/_headers` and the built `dist/index.html` against the security header rules. |
| `npm run check:budget` | Measure the initial JavaScript and CSS gzip size in `dist/` and enforce the budget. |
| `npm run check:terms` | Scan the checked-out tree and tracked file names for forbidden terms. |
| `npm run check` | The full local gate: typecheck, lint, test, build, header check and budget check. |

`check:terms` is not part of `check`; it runs in the pre-commit hook and in CI.

## Setup

```sh
npm ci
git config core.hooksPath .githooks
```

## Guards

A pre-commit hook runs the forbidden-terms check and, when installed, gitleaks on the staged changes. CI runs the forbidden-terms check over the checked-out tree, including tracked file names, and gitleaks over the full history.

The forbidden terms are never stored in the repository, only their SHA-256 hashes. Each entry is one or two distinctive words; longer entries are rejected by `hash-term`. Add a term with:

```sh
node scripts/hash-term.mjs "<term>" >> forbidden-terms.sha256
```

The command puts the term in your shell history and in process arguments, so run it in a private terminal session and clear the history afterwards.

## Security headers

`public/_headers` sets a strict Content-Security-Policy (scripts and styles only from the same origin, no inline code, framing and form posting disabled), HSTS with a one-year minimum, `nosniff`, a strict referrer policy, and a Permissions-Policy that disables the camera, microphone, geolocation and payment features. `npm run check:headers` verifies these rules and checks that the built page contains no inline scripts, styles or event handlers.

## Size budget

The initial page load must stay within 120 KB gzip of JavaScript and 20 KB gzip of CSS (1 KB is 1024 bytes). `npm run check:budget` measures only the files that `dist/index.html` references: script tags, module preloads and stylesheets. Lazily loaded chunks are not counted.

## Architecture

_A diagram will be added in a later plan._

## Status and roadmap

This is plan 1 of a series. The foundation (the intro, the privacy and header guards, the size budget) is in place. Later plans add a data pipeline, a retrieval-augmented question answering feature with a live station, an MCP server, a GraphRAG layer and a fine-tuning evaluation.

## Not affiliated

This project is independent. It uses only public data and is not endorsed by any project, organisation or employer it mentions.

## License

MIT. See [LICENSE](LICENSE).
