# skeleton comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## SkeletonRoot.svelte

- Bits UI 2.23 has no skeleton primitive and Fractalstyler has no `.skeleton` class among its 731
  registry entries, so the family is assembled from tokens that already exist: `bg-panel`,
  `bg-input`, `bg-surface`, `bg-button`, the `h-*` height rungs, the `width-*` caps, the corner
  presets and `overflow-hidden`. Nothing here depends on a stylesheet addition to look correct.
- The placeholder region is the accessible announce target: `role="status"` plus `aria-busy="true"`,
  with the human label pushed through a `sr-only` span rather than `aria-label` because live regions
  name themselves more reliably through their text content than through a label attribute.
- Every shape part renders `aria-hidden="true"`, so a screen reader hears one "Loading" sentence
  instead of a list of empty boxes.
- `loading` picks the branch: placeholder children while true, the `content` snippet once the data
  lands. When `content` is omitted and `loading` is false the root renders nothing at all, which is
  what a page-level "hide until ready" call site wants.
- `orientation` maps to `box` / `row` and the root also mirrors it to `data-orientation` so callers
  can target it from their own classes.
- `anim-fade-in` runs when the region mounts. That animation exists in the shipped stylesheet, so the
  entrance works even where the pulse and shimmer motion does not.

## SkeletonBlock.svelte

- The bare rectangle every other shape is built from. `width-*` utilities compile to
  `width: 100%; max-width: <rung>`, so a bar stretches to its parent and never overflows it.
- `grow` versus `shrink-0` keeps bars sane inside a horizontal root: a growable bar takes the
  leftover track, a fixed bar keeps its cap.
- `fill` and `motion` are optional overrides that fall back to the nearest root, so a whole page can
  be tinted once and individual rows can still opt out.

## SkeletonText.svelte

- `lines` is clamped through `skeletonLineCount` to `1`–`12` (`SKELETON_MAX_LINES`); a paragraph
  longer than that is a layout bug in the call site, not a skeleton.
- The final line takes `lastWidth` instead of `width`, which is the ragged edge that makes a
  placeholder read as prose. With `lines={1}` the only line is the last one, so pass `lastWidth`
  explicitly for a single-line title.
- Lines are drawn from a derived index array keyed by position, so changing `lines` only mounts and
  unmounts the difference.

## SkeletonAvatar.svelte

- `square` is `aspect-ratio: 1`, so the `h-*` rung alone fixes both axes and the slot stays round at
  any size rung; `shrink-0` stops a flex row from squashing it into an ellipse.

## SkeletonButton.svelte

- Rendered as an outlined control (`border-subtle`) carrying the inner bars instead of one solid
  rectangle, which is what makes the shape legible as a button rather than another line of text.
- `icon` draws a leading `h-sm square` stub and `caption` draws a flexing bar; both inherit the root
  fill and motion, both can be dropped for icon-only or label-only controls.

## context.ts

- `createContext` getters throw without a provider, so the context is read through a `has()` guard
  with a static fallback (`pulse` / `panel`). An orphan `Skeleton.Block` outside any root therefore
  still renders as a usable placeholder bar instead of crashing.

## skeleton-tokens.ts

- `motion` maps `pulse` to `anim-pulse`, `shimmer` to `anim-shimmer` and `none` to no class. Only
  `anim-pulse` is live in the installed stylesheet today: `registry.json` advertises `.anim-shimmer`
  with a gradient and `animation: shimmer 1.6s linear infinite`, but `dist/styles/motion-animation.css`
  ships neither the rule nor its `@keyframes`, so shimmer degrades to a static tinted block rather
  than breaking. When the keyframes are published the class starts animating with no change here.
- `fill` maps onto the four real background tokens; `bg-sunken` does not exist in the registry and is
  deliberately not referenced.
- `prefers-reduced-motion: reduce` already disables every `anim-*` utility in the stylesheet, so the
  family lands on the same static block for reduced-motion users without extra props.
