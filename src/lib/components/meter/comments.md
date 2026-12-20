# meter comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## MeterRoot.svelte

- `value`: Measured scalar value within `[min, max]`. @default 0
- `min`: Lower bound of the gauge scale. @default 0
- `max`: Upper bound of the gauge scale. @default 100
- `size`: Height step of the meter bar. @default 'h-xs'
- `shape`: Corner radius preset applied to track and indicator. @default 'round'
- `tone`: Status tone selecting the fill background via `TONE_BG_CLASS`.
- `class`: Additional Fractalstyler classes merged last.
