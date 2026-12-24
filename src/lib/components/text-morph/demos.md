# TextMorph demos

Each entry is one `PreviewStage` on `/components/text-morph`, tagged `demo="<id>"`.

- `label-swap` — a char-level morph between mode names, driven by buttons that rewrite `text`.
- `word-unit` — the same swap at word granularity, where untouched words never move.
- `entrances` — one label changed across every `enter` origin, plus the `spring` recipes.
- `compose` — `TextMorph.Segment` used by hand to sequence an arbitrary list of tokens.
