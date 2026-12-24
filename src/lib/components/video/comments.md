# Video

DOM media surface for a single `<video>` source with an optional app-drawn control overlay. The GPUI seed (`blocks/Video.svelte`) had no native player, so it faked the frame with an `<img>` and inline `aspect-ratio`/`object-fit`/`border-radius` styles; here the real element carries the media and every one of those axes collapses onto Fractalstyler vocabulary instead of `style=`.

## Anatomy

- `Video.Root` owns the `<video>`, the aspect frame, and the reactive play/mute/time state. It publishes that state through a `createContext` triplet so the control parts stay thin and can be reordered or replaced by the consumer.
- `Video.Controls` is the bottom overlay bar (`.cover` for the click-catching layer, then a `.ybot`-pinned scrim row). It renders play, time, seek, and mute by default, or a custom `children` row.
- `Video.PlayButton` / `Video.MuteButton` reuse `internal/button-props` (`buildButtonClasses` + `buildButtonAttrs`) so they pick up the same `press`, `focus-ring`, `pointer`, and `data-*` state hooks as every other button in the library, just forced to a neutral icon variant.
- `Video.SeekBar` is a real `role="slider"` `div` driven by pointer capture and `getBoundingClientRect()`; the fill width is a bare percentage handed to the sanctioned `cssSize` attachment, never `style=`.
- `Video.Time` formats `m:ss` from the shared context and offers elapsed / remaining / total / both layouts.

## Design notes

- No inline styles: the frame comes from `frame-16-9 / frame-4-3 / frame-1-1 / ...`, object-fit from `fit-*`, corners from `data-shape`, and the seek fill from the `--size` attachment. There is no continuous playhead-fraction primitive, so the fill width is quantised to an integer percent string rather than a raw float; this is a deliberate use of `cssSize` (which already accepts arbitrary string values) and is not a gap.
- Overlay controls live on `.cover` plus the edge pin ladder (`.pin-bm` etc. are the standalone-pin building blocks); the default bar uses `.cover .column .ybot` so the scrim hugs the bottom edge while the whole layer stays click-transparent except the control row (`.pointer-none` on the layer, `.pointer-auto` on the row).
- `muted` is bindable because autoplay policies require muted-autoplay and consumers need to read/force it; play/pause stays internal to avoid a second source of truth that would fight the element's own events.
- The overlay only appears when no `children` snippet is passed, so a consumer can fully replace the control layer without forking the frame.
- Native `controls` and the overlay are mutually exclusive by intent: `Video.Root` defaults `controls` off and `overlay` on, and the `native` demo shows the inverse.
- Keyboard: the seek bar handles Arrow/Home/End and moves by `step`; the play and mute buttons are real `<button type="button">` so they inherit focus and activation for free.
- Seed deviation: the GPUI seed rendered images and a placeholder glyph; the DOM build uses the genuine video element and therefore needs no "looks like an image" heuristic, so that logic is dropped rather than ported.
- `captions` takes a WebVTT URL and emits a real `<track kind="captions" default>` child, because a video surface without a caption track is an accessibility failure the consumer has to be given a way to fix. The library ships no caption files, so the track can only appear conditionally; Svelte's `a11y_media_has_caption` check is syntactic and cannot see a track behind an `{#if}`, so that single warning is expected on this family and is the reason the prop exists rather than a reason to ignore the rule.
