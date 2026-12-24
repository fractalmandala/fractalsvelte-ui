# Stepper demos

Every entry is one `PreviewStage` on `/components/stepper`, tagged `demo="<id>"`.

- `wizard` — a four-step checkout wizard: bound `value`, `Stepper.Content` panels and real Back / Continue buttons.
- `vertical` — `orientation="vertical"` with the connector rail beside each trigger and per-step status ink.
- `linear` — `linear` gating, a disabled step, an `error` step and the locked-tab-stop behaviour it produces.
- `controlled` — externally bound index with jump buttons, a live status readout and the roving tab stop described.
