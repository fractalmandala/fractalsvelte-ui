# popover comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## PopoverArrow.svelte

- `textColor`: Explicit arrow SVG colour matching the popover surface. @default 'text-inverse'

## PopoverClose.svelte

- Button-styled close action inside `Popover.Content` (`variant` defaults to `'ghost'`).

## PopoverContent.svelte

- `surface`: Overlay surface recipe (`elevated | overlayed | paneled | glass`). @default 'elevated'
- `shape`: Corner radius preset. @default 'modern'
- `pad`: Internal padding step. @default 'pad-md'
- `width`: Maximum width rung (`width-*`) mapped to Fractalstyler `width-*` / `wfull` classes. @default 'width-sm'
- `gap`: Vertical gap between child blocks inside the popover card. @default 'gap-sm'
- `side`: Preferred anchor side before collision flipping. @default 'bottom'
- `sideOffset`: Pixel distance from the trigger. @default 8
- `align`: Cross-axis alignment relative to trigger. @default 'center'

## PopoverOverlay.svelte

- Optional backdrop scrim (`bg-scrim`) behind floating popover content.

## PopoverPortal.svelte

- Teleports popover overlay and content into the portal root.

## PopoverRoot.svelte

- `open`: Bindable open state of the popover.
- `controller`: Optional imperative controller created via `createPopoverController()`.

## PopoverTrigger.svelte

- Button-styled trigger (`variant` defaults to `'outline'`) supporting click and `openOnHover` interaction modes.
