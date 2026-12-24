# segmented-control comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Composition

`SegmentedControl` is a thin styled composition over the existing `ToggleGroup` family, which already wraps Bits UI `ToggleGroup.Root`/`ToggleGroup.Item`. The root forces `type="single"` so exactly one segment is active, and paints the Bits root as a segmented track: `row ycenter wmax shrink-0 pad-xs mincurved bg-panel border-subtle` horizontally, or `box ytop` vertically. Behaviour (roving arrow-key focus, `loop`, `disabled` propagation, `data-state="on"` on the active item) comes entirely from the toggle group underneath; nothing here re-implements Bits internals.

## SegmentedControlRoot.svelte

- `value`: Bindable active segment value. Empty string means no segment chosen; Bits single-mode clears the selection when the active segment is pressed again.
- `orientation`: Vertical orientation switches the track to the toggle group's `box` layout so segments stack; the arrow-key axis follows automatically inside Bits.
- `gap`: Kept tight (`gap-xs`) by default so the segments read as one control rather than a button row.
- `class`: Merged last on the track, after the structural and surface classes, so consumer overrides win.

## SegmentedControlItem.svelte

- Defaults differ from `ToggleGroup.Item`: `variant="ghost"` so the pressed segment shows `--state-selected` against the panel track instead of a bordered outline button, `size="h-bs"` and `textSize="text-sm"` for a compact control. Any other `ToggleGroup.Item` prop passes straight through via the rest spread.
- `iconOnly`: Produces a square icon button (`square shrink-0`); the caller must supply `aria-label` for an accessible name since there is no text node.
- `children`/`child`: Forwarded untouched to `ToggleGroup.Item`, keeping Bits' `{ pressed }` snippet signature available for custom segment content.
