# dropdown-menu comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## DropdownMenuContent.svelte

- `surface`: Overlay surface recipe (`elevated | overlayed | paneled | glass`). @default 'elevated'
- `shape`: Corner radius preset. @default 'modern'
- `pad`: Inner padding step. @default 'pad-xs'
- `width`: Maximum width rung (`width-*`) mapped to Fractalstyler `width-*` / `wfull` classes. @default 'width-xs'
- `side`: Preferred placement side relative to trigger. @default 'bottom'
- `sideOffset`: Pixel distance from trigger. @default 6
- `align`: Cross-axis alignment relative to trigger. @default 'start'

## DropdownMenuRoot.svelte

- `open`: Bindable open state of the menu.
- `dir`: Reading direction (`ltr | rtl`). @default 'ltr'

## DropdownMenuTrigger.svelte

- Button-styled trigger (`variant` defaults to `'outline'`) or custom element via `child` snippet.
- Inner menu parts (`Portal`, `Group`, `GroupHeading`, `Item`, `CheckboxGroup`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Separator`, `Sub`, `SubTrigger`, `SubContent`, `Arrow`) are shared from `src/lib/internal/menu/`.
