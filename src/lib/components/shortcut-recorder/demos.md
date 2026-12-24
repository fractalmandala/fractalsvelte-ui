# ShortcutRecorder demos

Every entry is one `PreviewStage` on `/components/shortcut-recorder`, tagged `demo="<id>"`.

- `basic` — click-to-record field bound with `bind:value`, showing the canonical string, the structured `detail` and the cleared state.
- `guardrails` — `requireModifier`, a `reserved` list and a `disabled` recorder, with the rejection message surfaced by the hint line.
- `platform-glyphs` — the same stored chord rendered under `platform="mac"` and `platform="other"` to compare the normalised glyph sets.
- `custom-slots` — `Trigger` children snippet, a standalone `Chord` reading its own `value`, and a `Hint` with a fixed tone.
