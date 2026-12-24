# Fader demos

Every entry is one `PreviewStage` on `/components/fader`, tagged `demo="<id>"`.

- `vertical-default` — three upright faders with bindable values, per-fader cap size, tone, and step.
- `horizontal` — `orientation="horizontal"` channel with a live percentage readout.
- `caps-and-channels` — every `size` step against the three `channel` thickness steps.
- `thumb-shapes` — the five `shape` presets on the cap, proving they beat `.thumb`'s layered radius.
- `tones` — the filled channel across all 5 tones: neutral, info, success, warning, and danger.
- `scale-divisions` — hand-composed parts with a `bipolar` fill and a labelled `Fader.Scale`.
- `disabled-and-commits` — enabled fader logging `onValueCommit` events next to a disabled one.
