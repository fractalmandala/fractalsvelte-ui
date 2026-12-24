# Number Field demos

Every entry is one `PreviewStage` on `/components/number-field`, tagged `demo="<id>"`.

- `quantity` — seat counter bounded by `min`/`max` with hold-to-repeat step buttons and the live clamped value read back.
- `currency-affixes` — US dollars with a `prefix`, thousands grouping, and a function-form `suffix`.
- `locales-precision` — the same value formatted through `en-US`, `de-DE`, and `en-IN` locales plus a fractional `0.25` step.
- `sizes-states` — field height rungs, corner shapes, and the disabled, readonly, and invalid states.
- `custom-layout` — the four parts composed manually through the `children` snippet with centered digits.
