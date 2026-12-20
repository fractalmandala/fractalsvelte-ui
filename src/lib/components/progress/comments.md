# progress comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## ProgressRoot.svelte

- `value`: Completed amount within `[min, max]`, or `null` for an indeterminate bar. @default 0
- `min`: Lower bound of the progress range. @default 0
- `max`: Upper bound of the progress range. @default 100
- `size`: Height step of the progress track. @default 'h-xs'
- `shape`: Corner radius preset applied to track and indicator. @default 'round'
- `tone`: Status tone selecting the fill background via `TONE_BG_CLASS`.
- `class`: Additional Fractalstyler classes merged last.
