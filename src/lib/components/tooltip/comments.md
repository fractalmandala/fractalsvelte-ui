# tooltip comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## context.ts

- Stores the active `surface` setting inside `Tooltip.Content` so `Tooltip.Arrow` automatically matches inverted (`text-primary`) vs surfaced (`text-inverse`) fills.

## TooltipArrow.svelte

- `textColor`: Explicit arrow SVG colour overriding the inferred surface color.

## TooltipContent.svelte

- `surface`: Optional overlay surface recipe (`elevated | overlayed | paneled | glass`). When omitted, uses the high-contrast inverted `bg-button text-inverse shad-md` recipe.
- `shape`: Corner radius preset. @default 'mincurved'
- `pad`: Internal padding step. Defaults to `'px-sm py-xs'` when omitted.
- `width`: Optional max-width rung (`width-*`) when wrapping multiline tooltip text.
- `textSize`: Text size step. @default 'text-xs'
- `side`: Preferred anchor side. @default 'top'
- `sideOffset`: Pixel distance between trigger and tooltip. @default 6
- `align`: Cross-axis alignment relative to trigger. @default 'center'
- Bits UI links trigger to content with `aria-describedby` but emits no role, so the content carries `role="tooltip"` before `restProps` for screen readers and `getByRole('tooltip')`.

## TooltipPortal.svelte

- Teleports tooltip content through `BitsTooltip.Portal`.

## TooltipProvider.svelte

- Wraps a group of tooltips with shared delay and hoverability defaults (useful for zero-delay groups inside pages).

## TooltipRoot.svelte

- Wraps `BitsTooltip.Root` with bindable `open` and `triggerId`, forwarding `children` directly so Bits UI's parameterized trigger/tether snippet props pass through intact.

## TooltipTrigger.svelte

- Button-styled trigger (`variant` defaults to `'outline'`) or custom element via the `child` snippet.
