# navigation-menu comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## NavigationMenuContent.svelte

- `pad`: Internal padding step. @default 'pad-md'
- `width`: Maximum width rung (`width-*`) mapped to Fractalstyler `width-*` / `wfull` classes. @default 'width-md'
- `gap`: Vertical gap inside the panel. @default 'gap-sm'

## NavigationMenuIndicator.svelte

- Active trigger indicator bar animated via `spring spring-snappy`.

## NavigationMenuItem.svelte

- Individual item entry supporting hover-to-open (`openOnHover = true`) or click activation.

## NavigationMenuLink.svelte

- Navigation link supporting `active` (`aria-current="page"` state highlight via Fractalstyler `--state-selected`), `pad`, and `shape`.

## NavigationMenuList.svelte

- Wrapping flex row (`row ycenter wrap`) containing `NavigationMenu.Item` entries; forwards `children` directly so Bits UI `wrapperProps` apply cleanly.

## NavigationMenuRoot.svelte

- Top-level navigation state container supporting horizontal and vertical layouts, `bind:value`, and configurable hover delays.

## NavigationMenuSub.svelte

- Nested secondary navigation group inside a content panel.

## NavigationMenuTrigger.svelte

- Ghost button trigger (`size` defaults to `'h-md'`, `shape` to `'mincurved'`) with a trailing 180-degree rotating chevron powered by Fractalstyler `.caret[data-state="open"]`.

## NavigationMenuViewport.svelte

- Renders inside a relative wrapper (`navigation-menu-viewport-wrapper`) so the absolute floating panel (`mt-sm overflow-hidden`) opens beneath the menu bar without shifting layout flow.
