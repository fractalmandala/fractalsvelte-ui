# context-menu comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## ContextMenuContent.svelte

- `surface`: Overlay surface recipe (`elevated | overlayed | paneled | glass`). @default 'elevated'
- `shape`: Corner radius preset. @default 'modern'
- `pad`: Inner padding step. @default 'pad-xs'
- `width`: Maximum width rung (`width-*`) mapped to Fractalstyler `width-*` / `wfull` classes. @default 'width-xs'
- `sideOffset`: Pointer anchor offset in pixels. @default 4

## ContextMenuRoot.svelte

- `open`: Bindable open state of the pointer context menu.

## ContextMenuTrigger.svelte

- Right-click / long-press target zone styled with dashed panel borders by default unless `surface` is specified.
- Inner menu parts (`Portal`, `Group`, `GroupHeading`, `Item`, `CheckboxGroup`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Separator`, `Sub`, `SubTrigger`, `SubContent`, `Arrow`) are shared from `src/lib/internal/menu/`.
