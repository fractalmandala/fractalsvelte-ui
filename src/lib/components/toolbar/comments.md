# toolbar comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## ToolbarButton.svelte

- Standalone roving-focus action button inside `Toolbar.Root` (`variant` defaults to `'ghost'`, `size` to `'h-md'`, `shape` to `'mincurved'`).

## ToolbarGroup.svelte

- Single- or multiple-select toggle group inside a toolbar using Bits UI's discriminated `type` union (`'single' | 'multiple'`).

## ToolbarGroupItem.svelte

- Toggleable group button styled with `variant="ghost"` by default so Fractalstyler `[data-variant="ghost"][data-state="on"]` applies pressed feedback automatically.

## ToolbarLink.svelte

- Inline roving-focus anchor link inside `Toolbar.Root` (`variant` defaults to `'link'`).

## ToolbarRoot.svelte

- Roving-focus horizontal or vertical container (`outlined` bar surface by default) grouping `Toolbar.Group`, `Toolbar.Button`, and `Toolbar.Link`.
