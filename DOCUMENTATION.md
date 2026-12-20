# Documentation rules

Enforced by `pnpm run gate` (`scripts/gate.ts`, sections 6 and 7). Every new component must follow them.

1. **No comments in `src/`.** No `/** */`, `//` or `<!-- -->` in `.svelte`, `.ts` or `.js`. Explanatory text goes in `comments.md` inside each component folder (required by `scripts/gate.ts`); the documentation page pulls from it later.
2. **`demos.md` is the source of truth for demos.** One line per variation, written ``- `kebab-id` — what it shows.`` The route `src/routes/components/<name>/+page.svelte` must render one `<PreviewStage demo="kebab-id">` per listed id, and nothing extra.
3. **`api.md` is the API reference.** One `## Namespace.Part` section per part exported from `index.ts`, each a table `| Prop | Values | Default | Description |`. Every prop destructured by the part must have a row, with accepted values, the default (or `—`) and a one-line description. The demo page renders it with `<ApiReference source={api} />` using `import api from '../../../lib/components/<name>/api.md?raw'`.

A component with no standalone demo page (only `provider`) is listed in `NO_ROUTE` inside the gate and still needs `comments.md`, `demos.md`, and `api.md`.
