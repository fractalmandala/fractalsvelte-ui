# Stack

Flexible linear layout container, ported from the GPUI `layout/Stack.svelte`.

- The GPUI edition composes the canonical Fractalstyler class language verbatim and so does this one; alignment stays axis-absolute (x is horizontal, y is vertical), so the prop-to-class lookup tables flip between the cross and main role of each axis depending on `orientation`.
- GPUI's `direction: 'row' | 'column'` renames to `orientation: 'horizontal' | 'vertical'`, reusing the existing `Orientation` union from `tokens.ts` exactly like `ButtonGroup` and `CheckboxGroup` do (DECISIONS rule 9).
- GPUI's `baseline` alignment is dropped: the DOM has no single Fractalstyler class for it on flex containers and `align-items: baseline` needs no class elsewhere; use `start` or pass a custom class. `stretch` is likewise omitted because flex children already stretch by default.
- GPUI's freeform `padding` class string prop narrows to the semantic `Pad` union; arbitrary padding like `px-lg py-sm` can still go through `class`.
- The lookup tables produce classes inside `$derived` values, which the gate does not inline-scan; every mapped class (`row`, `box`, `xleft`, `xcenter`, `xright`, `ytop`, `ycenter`, `ybot`, `xbetween`, `xaround`, `ybetween`, `yaround`, `wrap`) exists in the Fractalstyler registry.
