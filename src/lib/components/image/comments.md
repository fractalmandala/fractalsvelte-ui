# Image

DOM port of the GPUI `display/Img.svelte`: a sized, cropped image with lazy loading and a placeholder state for missing or failed sources.

- GPUI sized the image and its placeholder box with inline `width/height/object-fit/border-radius` styles, which are forbidden here. Those axes collapse onto Fractalstyler vocabulary instead: `width` maps to the canonical `Width` token steps (`width-full` resolving to `wfull`), `height` to the `Size` (`h-*`) steps, `fit` to `fit-cover / fit-contain / fit-fill / fit-scale-down`, aspect cropping to the `frame-*` classes, and the shape radius to `data-shape` (rounded corner tokens) on an `overflow-hidden` wrapper. Arbitrary pixel sizes from GPUI are intentionally not supported; pick the nearest token step.
- GPUI's `radius` numeric override has no token equivalent and was dropped; `shape="round"` covers the fully circular case.
- The placeholder state is richer than GPUI's: the wrapper carries `data-state` (`idle | loading | loaded | error`, exported as `IMAGE_STATES`), `error` covering both a missing `src` and a failed load. The placeholder block is `bg-panel text-muted` centred, shows the `fallback` snippet or the `alt` text (GPUI's `placeholder` snippet renamed to `fallback` to match `Avatar.Fallback`), and is exposed to assistive tech as `role="img"` with an `aria-label`, so the fallback always carries a text alternative.
- Lazy loading is native: `loading="lazy"` (default) plus `decoding="async"`; GPUI had no equivalent since it loaded bytes itself.
- `{#key src}` remounts the `img` element on source changes so load/error state always reflects the current `src`.
- Single-part namespace (like `Container`): everything the GPUI source did happens in one wrapper, so there is no second part to split out.
