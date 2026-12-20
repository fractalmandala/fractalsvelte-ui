# link-preview comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## LinkPreviewArrow.svelte

- `textColor`: Arrow SVG colour matching the preview surface. @default 'text-inverse'

## LinkPreviewContent.svelte

- `surface`: Overlay surface recipe (`elevated | overlayed | paneled | glass`). @default 'elevated'
- `shape`: Corner radius preset. @default 'modern'
- `pad`: Internal padding step. @default 'pad-md'
- `width`: Maximum width rung (`width-*`) mapped to Fractalstyler `width-*` / `wfull` classes. @default 'width-sm'
- `gap`: Vertical gap between child preview blocks. @default 'gap-sm'
- `side`: Preferred anchor side relative to trigger. @default 'bottom'
- `sideOffset`: Pixel distance between link and preview card. @default 8
- `align`: Cross-axis alignment relative to trigger. @default 'center'

## LinkPreviewPortal.svelte

- Teleports the preview card through `BitsLinkPreview.Portal`.

## LinkPreviewRoot.svelte

- `open`: Bindable open state of the preview card.
- `openDelay`: Hover open delay in milliseconds. @default 300
- `closeDelay`: Hover close delay in milliseconds. @default 150

## LinkPreviewTrigger.svelte

- Anchor element styled via `data-variant="link"` with keyboard `focus-ring`.
