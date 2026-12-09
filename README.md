# portfolio

Andrey Lopes's portfolio, in English and Portuguese, built with React, TypeScript and Vite.

- A question field answered by Claude from a set of notes about me, with citations and the tool steps shown while it works
- A knowledge graph of companies, projects, technologies and hobbies, drawn with three.js and with an SVG fallback
- An intro that adapts to the visitor's browser

## Privacy

The page reads these browser values, all in the browser:

- preferred languages (`navigator.languages`)
- time zone and local time
- viewport width
- pointer type (coarse or fine)
- color scheme preference and reduced-motion preference
- the Save-Data preference (`navigator.connection.saveData`)
- approximate device memory (`navigator.deviceMemory`) and CPU core count
  (`navigator.hardwareConcurrency`)
- the referrer, of which only the host is kept (a same-origin referrer is
  dropped)
- the `for` query parameter, the only query parameter read (for the optional
  greeting)

The Save-Data preference, device memory and CPU core count are used only to
choose a rendering tier (full, lite or poster) that is described in a caption. The other values
choose the language and theme, and appear in captions; the viewport width and
pointer type feed the tier and the device class; the time zone and local time
are derived but not displayed.

Those values stay in the browser. The one thing the page sends is a question typed or picked in the assistant, with the current language, to `/api/ask`, which forwards the question to the Claude API. The function logs token counts and error status, never the question. The rate limiter keeps the client IP in memory. The page sets no cookies, runs no analytics and uses no storage.

The `for` parameter accepts letters, digits, space and `. , & ' ’ -` (up to 60
characters); anything else gives the generic greeting.

## The assistant

The notes live in `content/about-andrey.en.md` and `.pt.md`; `npm run build:notes` generates `src/demo/corpus.ts` from them. The server function (`src/server/`) gives Claude three read-only tools over the notes and the graph, and streams the steps and the answer as newline-delimited JSON.

It answers only questions about me. Requests need a same-host `Origin` and a JSON body, questions are limited to 300 characters, each client gets 8 per 10 minutes, links other than my GitHub and LinkedIn are removed from answers, and the API key stays on the server. The limits are kept per server instance, so also set a monthly spend limit on the API account.

To run it locally, copy `.env.example` to `.env` and set `ANTHROPIC_API_KEY`. Without a key the page says the assistant is offline and shows keyword matches.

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
| `npm run build:notes` | Regenerate the assistant's notes from `content/`. |
| `npm run check` | The full local gate: typecheck, lint, test, build, header check and budget check. |

`check:terms` is not part of `check`; it runs in the pre-commit hook and in CI.

## Setup

```sh
npm ci
git config core.hooksPath .githooks
```

## Guards

A pre-commit hook runs the forbidden-terms check and, when installed, gitleaks on the staged changes. CI runs the forbidden-terms check over the checked-out tree, including tracked file names, and gitleaks on the pushed commits.

Before the first publish, run `gitleaks git .` manually over the whole history; CI only scans the commits it is given.

The forbidden terms are never stored in the repository, only their SHA-256 hashes. Each entry is one or two distinctive words; longer entries are rejected by `hash-term`. Add a term with:

```sh
node scripts/hash-term.mjs "<term>" >> forbidden-terms.sha256
```

The command puts the term in your shell history and in process arguments, so run it in a private terminal session and clear the history afterwards.

## Security headers

`public/_headers` sets a strict Content-Security-Policy (scripts and styles only from the same origin, no inline code, framing and form posting disabled), HSTS with a one-year minimum, `nosniff`, a strict referrer policy, and a Permissions-Policy that disables the camera, microphone, geolocation and payment features. `npm run check:headers` verifies these rules and checks that the built page contains no inline scripts, styles or event handlers.

## Size budget

The initial page load must stay within 120 KB gzip of JavaScript and 20 KB gzip of CSS (1 KB is 1024 bytes). `npm run check:budget` measures only the files that `dist/index.html` references: script tags, module preloads and stylesheets. Lazily loaded chunks are not counted.

## License

MIT. See [LICENSE](LICENSE).

## Third-party assets

- Inter (variable) via `@fontsource-variable/inter`, self-hosted, licensed under the SIL Open Font License 1.1.
