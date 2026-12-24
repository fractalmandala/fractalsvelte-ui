# Status

Status pill with an integrated indicator dot, plus the standalone dot. Ported from the GPUI `display/Status.svelte`, folding in `display/Dot.svelte` as the `Status.Dot` part (the family registry retires `dot` as an alias of `status`).

- GPUI computed `color-mix()` tints and inline height/border/radius styles by hand; on the DOM the Fractalstyler attribute types do this natively: `data-tone` emits the tinted background/border/ink triple, `data-size` the height, `data-shape` the radius — so the pill is built like `Badge` (`.badge inline-flex row xcenter ycenter gap-xs px-sm weight-500 select-none`) with zero inline styles.
- `Status.Dot` is a real part, not a variant: GPUI shipped `Dot.svelte` as its own composable component and consumers use it standalone outside any pill. Here it is the vocabulary's `.dot` (a `0.25em` `currentColor` circle) instead of GPUI's generated inline SVG ring, so no icon or SVG is involved and the dot scales with the surrounding `data-text-size`.
- GPUI's dot animation was a hand-built SVG ping ring (expanding radius + fade). Fractalstyler's `.anim-ping` carries no base keyframes, so `animated` maps to `.anim-pulse` — an opacity breathing that reads as "live" without custom CSS. This is the one visible behaviour difference from GPUI.
- Colour-only signalling is avoided: the pill always renders a text label (`children` over `label`), and a standalone `Status.Dot` is either `aria-hidden` (when its pill already says the state) or gets `role="img"` + `aria-label` from the `label` prop.
- GPUI's `variant` accepted both `Variant` and message tones (`info/success/warning/danger`). The tinted semantic axis collapses onto the canonical `Tone` token (`tone` prop, matching `Badge`), while `Variant` stays on `Status.Dot` where it only picks an ink class.
- GPUI's per-size dot diameters (6/8/12 px) have no pixel classes; the `.dot` component sizes in `em`, so dot size is expressed through `textSize` steps instead.
