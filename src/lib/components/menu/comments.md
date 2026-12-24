# menu comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Headless source

- Bits UI 2.23 keeps its generic menu in an internal module (`bits/dist/bits/menu`) and does not
  re-export a `Menu` namespace from the package entry point. `DropdownMenu` is that module's public
  alias, and it is what `src/lib/internal/menu/` already wraps, so this family imports it under the
  name `BitsMenu` instead of inventing a `Menu` import that does not exist.
- The parts below are not new Bits wrappers: `Portal`, `Group`, `GroupHeading`, `Item`,
  `CheckboxGroup`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Separator`, `Sub`, `SubTrigger`,
  `SubContent`, and `Arrow` are the exact shared components from `src/lib/internal/menu/` that
  `dropdown-menu` and `context-menu` also consume. `menu` is that item/list layer exposed under its
  own canonical namespace, so the three families stay byte-identical in behaviour and ink.
- Only `Menu.Root`, `Menu.Trigger`, `Menu.Content`, and `Menu.Shortcut` are new files. Root, Trigger,
  and Content are modelled on `dropdown-menu` (the trigger-anchored variant) while `context-menu`
  keeps its own pointer-anchored variants.

## MenuRoot.svelte

- `open`: Bindable open state of the menu.
- `dir`: Reading direction (`ltr | rtl`) forwarded to Bits for arrow-key and alignment mirroring.

## MenuTrigger.svelte

- Button-styled trigger (`variant` defaults to `'outline'`) built from `internal/button-props.ts`,
  so it inherits the exact `data-variant` / `data-size` / `data-shape` / `data-text-size` attributes
  every other trigger in the library emits.
- `child` renders an arbitrary anchor (icon, text field, table row) with the menu listeners spread
  onto it.

## MenuContent.svelte

- `surface`: Overlay surface recipe (`elevated | overlayed | paneled | glass`). @default 'elevated'
- `shape`: Corner radius preset, emitted as `data-shape` for Fractalstyler's attribute layer. @default 'modern'
- `pad`: Inner padding step, tight by default so items sit close together. @default 'pad-xs'
- `width`: Maximum width rung (`width-*`) mapped to Fractalstyler `width-*` / `wfull` classes. @default 'width-xs'
- `side` / `sideOffset` / `align`: Floating UI placement relative to the trigger anchor.
- `loop`: Arrow-key focus wraps between the last and first item. @default true
- `scroll-menu` gives the panel its menu-specific scroll behaviour and `focus-none` suppresses the
  outline Bits would otherwise show on the panel itself.
- Never combine this with Fractalstyler's `.floating`: Bits positions with Floating UI (DECISIONS 5).

## MenuItem.svelte (shared, `src/lib/internal/menu/`)

- `inset` and `tone` are library-only props; `tone` resolves through `internal/tone-classes.ts`, so a
  destructive action reads as `.text-danger` rather than a bespoke red.
- Hover, typeahead, roving focus, and `data-highlighted` styling come from Bits.

## MenuCheckboxItem.svelte / MenuRadioItem.svelte (shared)

- Both reserve a fixed-width leading indicator slot (`h-sm square`) so labels align with plain items
  whether or not they are on.
- Checkbox indicators are `luCheck` when checked and `luMinus` when indeterminate; radio items render
  an 8 px `luCircle` dot.

## MenuSubTrigger.svelte (shared)

- Renders a trailing `luChevronRight` and keeps the label in a `min0` flex child, unless the consumer
  passes `child`.

## MenuSeparator.svelte (shared)

- `bt-sub my-xs` on a full-width rule: one hairline between item clusters.

## MenuShortcut.svelte

- Library-only presentational part with no Bits counterpart: the trailing, right-aligned monospace key
  hint (`text-xs font-mono`) inside a `Menu.Item`.
- `Menu.Item` is a `row` with a plain `gap-sm` and no space-between, and Fractalstyler has no
  `margin-left: auto` token (`.mleft` is `text-align: left`), so the hint claims the leftover track with
  `grow` and parks its content at the row end with `xright` plus the `pl-lg` gutter.
- It is a `<span>` rather than `<kbd>` on purpose: a shortcut in a menu is decoration, not a
  repeatable key-binding element, and `Menu.Item` already owns the button semantics.

## MenuArrow.svelte (shared)

- `textColor` defaults to `text-inverse` so the arrow reads against the overlay surface it points from.
