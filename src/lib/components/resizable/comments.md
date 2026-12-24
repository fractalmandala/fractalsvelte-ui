# Resizable

Split-pane layout primitives with pointer-drag and keyboard resizing, hand-rolled on plain `<div>` elements — Bits UI ships no resizable primitive.

## ResizableRoot.svelte

- Owns a `ResizableController` (percent layout maths) and publishes it through context so sibling parts register into it.
- `sizes` is bindable output: the split state resolves it from `defaultSize` values and keeps it summing to 100. An echo guard stops the prop/effect ping-pong when the bound array is written back.
- The container measures itself through an attachment + `ResizeObserver`; vertical stacking converts percents into px offsets from those measurements.
- A vertical `Resizable.Root` must be given a concrete height by the consumer (e.g. `h-xl`); absolutely stacked panes cannot define the stack height themselves.

## ResizablePanel.svelte

- Registers a live record (getters over the props) so `minSize` / `maxSize` / `defaultSize` can change without re-registering; `sort()` orders records by DOM position with `compareDocumentPosition` in an untrack, avoiding the read-while-write attach loop.
- Horizontal panes size through the sanctioned `cssSize` attachment (`--size` percent) consumed by Fractalstyler's `.sized`; handle pixels are absorbed by flex shrink.
- Vertical panes have no continuous height token in the registry, so they ride the `.indicator` recipe (positioned box from `--ix/--iy/--iw/--ih`, written bare-number px through an attachment, same mechanism as `cssSize`) plus `.pointer-auto` to cancel the recipe's `pointer-events: none`. This is the documented workaround for the missing height counterpart of `.sized`.
- `minWidth` maps to the `wmin-*` measure-token ladder — hard CSS floors ride existing tokens instead of invented pixel values.

## ResizableHandle.svelte

- The handle is `role="slider"` with `aria-orientation` describing the divider itself (side-by-side panes get `vertical`, stacked panes get `horizontal`), plus `aria-valuenow/min/max` in percents and `aria-controls` pointing at the pane before it. A splitter is a `separator` that behaves like a slider; the slider role is used because it is the role screen readers already announce a percentage against, and because Svelte's a11y pass classifies `separator` as non-interactive and would otherwise reject the required `tabindex="0"` — and this repo forbids `svelte-ignore` comments in `src`.
- Pointer drag uses pointer capture on the handle; each frame feeds a relative delta into `resizeBy`, so min/max clamping is applied continuously.
- Keyboard contract: `ArrowLeft/ArrowRight` (horizontal) or `ArrowUp/ArrowDown` (vertical) step by 5 percent, `Shift` steps by 20, `Home`/`End` jump to the pane's min/max share, double-click restores the default split.
- The grip icon marks the drag axis: `luGripVertical` between side-by-side panes, `luGripHorizontal` between stacked panes.
