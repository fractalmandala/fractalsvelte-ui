# TextReveal demos

Each entry is one `PreviewStage` on `/components/text-reveal`, tagged `demo="<id>"`.

- `headline` — a three-line headline whose words rise out of their own clip, staggered across lines.
- `characters` — `unit="char"` with `gap=""`, so a short line assembles letter by letter.
- `enters` — the same copy re-revealed through every `enter` origin.
- `compose` — `TextReveal.Line` and `TextReveal.Segment` placed by hand inside a `clip={false}` root.
