# Code

Inline code run rendered as a real `<code>` element. Ported from the GPUI `typography/Code.svelte`.

- The GPUI source is inline code only: it has no block, no language, no copy affordance and no line numbering, so the port stays a single `Root` part rather than growing a `Block`/`Pre` half it never had. A fenced block belongs to the `prose`/`pop` surface, not this family.
- GPUI faked its chip with `style="display: inline-flex; align-items: center; min-height: {n}px"`. Inline styles are forbidden in this library, so the same composition is expressed with tokens: `inline-flex row ycenter gap-xs px-xs`.
- GPUI's `H` map (12/16/20/27/32/40) is literally the Fractalstyler `--h-xs` to `--h-xl` scale, so `size` maps straight onto the canonical `Size` union from `tokens.ts`. The one difference: Fractalstyler has no `min-height` utility beyond `hmin0`, so `h-*` sets an exact height where GPUI set a floor. At the default `h-sm` the two agree, because a `text-md` mono run at `lh12` is already taller than 16px.
- GPUI's `surface` axis (`state-hover` default) is not a `tokens.ts` surface: `InlineSurface` covers panel fills, not control states. `CodeSurface` therefore extends the canonical `InlineSurface` with `state-hover` and `state-selected` instead of replacing it, which keeps GPUI's default reproducible (DECISIONS rule 9).
- `shape` replaces the hard-coded `mincurved` with the canonical `ControlShape` axis, matching `Kbd`.
- `border` keeps GPUI's five registry values, default `border-none`.
- `textSize` is GPUI's `textsize` renamed to camelCase for parity with `Badge`, `Kbd` and `Card`, and the canonical `TextSize` union is reused unchanged.
- `textColor` is new relative to the GPUI source, which inherited the surrounding ink. The port inherits too (no default); the prop exists so a tone can be set without reaching for `class`.

## CodeRoot.svelte

- `size`: Control height rung of the chip. @default 'h-sm'
- `shape`: Corner radius step. @default 'mincurved'
- `surface`: Panel fill or control-state fill. @default 'state-hover'
- `border`: Ring weight around the chip. @default 'border-none'
- `textSize`: Font size step inside the chip. @default 'text-md'
- `textColor`: Optional ink class; unset inherits the surrounding colour.
- `ref`: Bindable reference to the `<code>` element.
- `class`: Additional Fractalstyler classes merged last.
