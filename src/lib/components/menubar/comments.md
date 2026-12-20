# menubar comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## MenubarContent.svelte

- `surface`: Overlay surface recipe (`elevated | overlayed | paneled | glass`). @default 'elevated'
- `shape`: Corner radius preset. @default 'modern'
- `pad`: Inner padding step. @default 'pad-xs'
- `width`: Maximum width rung (`width-*`) mapped to Fractalstyler `width-*` / `wfull` classes. @default 'width-xs'
- `side`, `sideOffset`, `align`: Floating placement options relative to active menubar trigger.

## MenubarMenu.svelte

- Scoped top-level menu group inside `Menubar.Root`.

## MenubarRoot.svelte

- Horizontal roving-focus bar containing `Menubar.Menu` sections with `outlined` bar surface by default.

## MenubarTrigger.svelte

- Ghost button trigger (`size` defaults to `'h-md'`, `shape` to `'mincurved'`) switching active menus on hover or arrow keys while another menu is open.
- Inner menu parts are shared from `src/lib/internal/menu/`.
