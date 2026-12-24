# Waveform

Audio waveform surface: a row of bars that either renders an amplitude array (`static`) or a live equaliser pulse (`live`). This is the family the restored `.anim-wave` / `.anim-stretch` keyframes were waiting for.

## Anatomy

- `Waveform.Root` owns the state (peaks, progress, duration, mode) and publishes it through a `createContext` triplet so `Waveform.Bars` and `Waveform.Time` stay presentational. When used on its own with no `children` it renders a default `Waveform.Bars`.
- `Waveform.Bars` renders the row. It is also independently usable inside a custom `children` body so consumers can compose their own layout (bars plus a legend, transport buttons, etc.).
- `Waveform.Time` formats `m:ss` readouts (elapsed / remaining / total / both) from the shared progress and duration.

## Zero-style bar geometry

- Bar thickness is a continuous px value, but we never touch `style=`: each bar carries `.sized` and the thickness is handed to the sanctioned `cssSize` attachment (`--size`), the same mechanism `Progress`, `Meter`, and `Toast` use for their fill widths.
- Bar height must come from an existing sizing rung. The `h-*` ladder (`BAR_RUNGS`, eight steps from `h-xs` to `h-3xl`) is the only rung scale available, so static amplitudes in `0..1` are quantised to the nearest rung via `peakToRung`. A live continuous amplitude rung does not exist in the registry — that quantisation is a deliberate, documented Fractalstyler gap rather than a licence to write `style=`.
- The played/unplayed split is expressed purely by class: bars before `playedCount` get the tone background, the rest get `state-hover`. There is no positioned playhead element, so no percentage-`left` primitive is needed.

## Live animation

- In `live` mode every bar is `hfull` inside a fixed-height row and gets `.anim-stretch` (or `.anim-wave`) plus `--i` set through the family-local `cssIndex` attachment. `cssIndex` mirrors the house `cssSize` attachment (see `internal/size-var.svelte.ts`) and follows the same precedent the drawer family uses for `--enter-*` vars; it is needed because the shared `cssSize` only writes `--size`, while the wave/stretch keyframes phase on `--i`.
- The delay is `calc(var(--i, 0) * 0.15s)`, so a bare index per bar produces a travelling wave across the row.
- All seven `.anim-*` classes are wrapped in the registry's `prefers-reduced-motion` guard, so under reduced motion the bars fall back to a static `hfull` row automatically.

## Interaction and a11y

- When `interactive` (default) the bars row is a real `role="slider"` with `tabindex`, arrow-key stepping, and pointer-capture drag seeking computed from `getBoundingClientRect()` — no `style=`, no pixel CSS. When off it degrades to a plain `role="img"`.
- Seek clamps to `0..100`, writes the bindable `progress`, and fires `onSeek`, so state can be lifted or bound by the consumer.

## Seed deviation

- The GPUI `blocks/Waveform.svelte` seed drew SVG-free boxes with inline `width/height/border-radius` and pixel `barWidth/barGap` styles, and seeked via measured `onlayout`. The DOM port keeps the seek-by-position behaviour but re-expresses geometry as `.sized` + rung classes, spacing as the `gap-*` ladder, and drop-in colours as tone utilities, so nothing renders through inline styles.
