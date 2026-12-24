# hover-card comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Headless source

- Bits UI has no standalone `HoverCard` export in v2.23, so this family is `Popover` in hover mode:
  `HoverCard.Root` mounts `BitsPopover.Root` and `HoverCard.Trigger` mounts `BitsPopover.Trigger` with
  `openOnHover` enabled. Bits already keeps the hover-opened card out of the focus trap until the
  pointer actually enters it, which is the behaviour a hover card needs and the reason a plain
  `Popover` was preferred over hand-rolled pointer timers.
- The family is deliberately the pointer-hover twin of `link-preview` (which uses Bits
  `LinkPreview`) and the non-press sibling of `popover`/`tooltip`.

## HoverCardRoot.svelte

- `open`: Bindable open state of the card.
- `openOnHover` / `openDelay` / `closeDelay`: Hover timing defaults published to the trigger through
  `context.ts`, so consumers write the timing once on the Root the same way they do for
  `LinkPreview.Root`.
- Default timings (300 ms in, 150 ms out) match Bits `LinkPreview`, so a hover card and a link
  preview feel identical to the pointer.

## context.ts

- Holds the `HoverCardHoverContext` getters created by `HoverCard.Root` and read by
  `HoverCard.Trigger`. Getters (rather than plain values) keep the inherited timings reactive.
- `DEFAULT_HOVER_OPEN_DELAY` / `DEFAULT_HOVER_CLOSE_DELAY` live in a module so the instance script
  never needs `export const`, which is illegal in a Svelte 5 component.

## HoverCardTrigger.svelte

- Rendered as a `<button type="button">` typed as a link through `data-variant="link"`, with
  keyboard `focus-ring` and `mincurved` focus shape. Hover cards must also open from keyboard focus,
  so a native focusable element is required rather than a styled span.
- `openOnHover`, `openDelay` and `closeDelay` fall back to the Root context when unset, which is why
  they are read as `undefined` here instead of carrying their own defaults.
- For a real navigational anchor, pass the `child` snippet and spread `props` onto an `<a>`; Bits
  keeps the pointer listeners either way.

## HoverCardContent.svelte

- `surface`: Overlay surface recipe (`elevated | overlayed | paneled | glass`). @default 'elevated'
- `shape`: Corner radius preset, emitted as `data-shape` so Fractalstyler types the corners. @default 'modern'
- `pad`: Internal padding step. @default 'pad-md'
- `width`: Maximum width rung (`width-*`) mapped to Fractalstyler `width-*` / `wfull` classes. @default 'width-sm'
- `gap`: Vertical gap between child blocks inside the card. @default 'gap-sm'
- `side` / `align` / `sideOffset`: Floating UI placement, offset by 8 px so the arrow has room.
- `z-modal`, `spring spring-snappy` and `focus-none` mirror the other overlay families: Bits owns the
  enter/exit transitions through `data-starting-style` / `data-ending-style`.
- Never pair this with Fractalstyler's `.floating`; Bits positions with Floating UI (DECISIONS 5).

## HoverCardPortal.svelte

- Teleports the card through `BitsPopover.Portal` so it escapes `overflow-hidden` ancestors; `to` and
  `disabled` pass straight through to Bits.

## HoverCardArrow.svelte

- `textColor`: Arrow SVG colour, defaulted to `text-inverse` so it reads against the overlay surface.

## HoverCardClose.svelte

- Ghost button used when a card is pinned open by pressing the trigger; it settles the shared
  Popover open state through `BitsPopover.Close`.
