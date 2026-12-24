# Timeline demos

Every entry is one `PreviewStage` on `/components/timeline`, tagged `demo="<id>"`.

- `vertical` — the default ruled column: dot markers, tone accents, a current event and mono timestamps.
- `numbered` — `marker="number"` with `dense` and a `dashed` connector, for build pipelines and audit trails.
- `horizontal` — the same events laid out along a wrapping row, where the connector runs between beads.
- `cards` — `Timeline.Content` panels carrying commits, authors and actions, plus a custom `marker` snippet.
