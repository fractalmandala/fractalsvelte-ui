# Heading

Semantic `h1`-`h6` primitive: the tag comes from `level`, the look comes from the Fractalstyler type scale. Ported from the GPUI `typography/Heading.svelte`.

- GPUI cannot render heading tags, so it drew every heading as a `<text>` node. The DOM port renders the real element through `<svelte:element>`: `level` selects `h1`-`h6`, which gives the document outline, the label-for-landmark relationship and Fractalstyler's base `text-wrap: balance` for free.
- GPUI's per-level `defaultSizeMap` and `defaultWeightMap` are carried over verbatim, so `level` alone still reproduces the ported scale (1 reads `text-4xl weight-800`, 6 reads `text-md weight-500`). `size` keeps GPUI's decoupling: it moves the visual scale without moving the tag.
- GPUI's `textsize` prop renames to camelCase `textSize`, matching `Badge`, `Kbd`, `Card` and `Grid` in this library.
- Fractalstyler's canonical `TextSize` union stops at `text-3xl`; the display end of the heading scale needs two more rungs, so `HeadingTextSize` widens it with `text-4xl` and `text-5xl`, both of which exist in the registry. Nothing narrower is invented: `TextColor` comes straight from `tokens.ts`.
- `weight` reuses the registry's `weight-300`-`weight-800` axis as a family-local `HeadingWeight` union, because `tokens.ts` has no weight axis yet.
- `tracking` is the one prop GPUI advertised in its own doc line but could not implement (GPUI cannot letter-space). The DOM has six real tokens for it (`ls-tight-*`, `ls-wide-*`), so the axis is exposed; an uppercase eyebrow is `class="tt-u" tracking="ls-wide-xl"`.
- Line-height is fixed at `lh12`, exactly as in the GPUI source. Override it through `class` if a display size needs `lh11`.
- Margins are not part of the component: the Fractalstyler base layer already zeroes `h1`-`h6` margins, so vertical rhythm belongs to the parent `Stack`/`Container` gap.

## HeadingRoot.svelte

- `level`: Heading level, drives the rendered tag. @default 2
- `size`: Visual level, independent of the tag; falls back to `level`.
- `textSize`: Explicit font size step, otherwise the per-level scale.
- `weight`: Explicit font weight, otherwise the per-level weight scale.
- `tracking`: Letter-spacing token, applied after the size rung.
- `textColor`: Ink class. @default 'text-primary'
- `ref`: Bindable reference to the rendered heading element.
- `class`: Additional Fractalstyler classes merged last.
