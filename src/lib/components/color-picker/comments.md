# color-picker comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## General design

- Bits UI 2.x ships no color-picker primitive, so this family stays honest with native DOM: an
  `<input type="color">` colour well plus a validated hex text field, sharing one bindable value
  through context. The value canon is lowercase `#rrggbb`.
- Fractalstyler classes are static tokens and zero-CSS forbids `style=` attributes, so a div cannot
  be painted with an arbitrary colour. The native colour input is the one element the browser paints
  from its own value, which is why it doubles as the live swatch. Arbitrary preset swatches would need
  a dynamic background token and are deliberately left out (reported as a fractalstyler gap).

## ColorPickerRoot.svelte

- Layout wrapper (`row ycenter gap-sm`) that owns the bindable `value` and passes `value()`,
  `setValue()`, `disabled()`, `size()`, and `shape()` accessors down through context so children
  inherit the root's axes unless overridden.
- With `name` set, a hidden `<input type="hidden">` submits the normalized colour with the
  enclosing form; garbage typed into the hex field never reaches it because submission falls back to
  `#000000` until a valid hex is committed.

## ColorPickerNative.svelte

- Renders `<input type="color">` one-way (`value=` plus `oninput`) so every OS picker tick flows
  into the shared context value. `normalizeHexColor` guards the DOM value: an invalid root value
  still renders a legal `#000000` swatch instead of a browser-reset input.
- Chrome logs a `The specified value "" does not conform to the required format` warning once per `<input type="color">` as Svelte creates the element (the type is applied before the hex). Verified not to come from this component: a literal `value="#abcdef"` warns identically, and every input ends up holding the correct hex, so `tests/lib.ts` ignores that one line and `mount.spec.ts` asserts the final values instead.

## ColorPickerInput.svelte

- Field chrome mirrors `Input.Root`: a `field` span with `data-size`/`data-shape` and
  `border bg-input`; fractalstyler's `.field:has([aria-invalid='true'])` rule paints the danger
  border while the text is not a 3- or 6-digit hex.
- Typing updates the shared value immediately when the string normalizes to a valid hex; on blur or
  Enter the text is canonicalized (lowercase, 3-digit shorthand expanded) or reverted to the last
  committed colour.
- An `$effect` re-syncs the text from the context whenever the native colour well changes and the
  field is not focused, so the two inputs never fight over the caret.

## color-utils.ts

- `isValidHexColor` accepts `#rgb` and `#rrggbb`; `normalizeHexColor` expands shorthand and
  lowercases, returning `null` for anything else.

## index.ts

- Only three parts are exported. Everything above (formats, gradient area, eye-dropper, preset
  swatches) needs dynamic colour painting or colour-space maths beyond a primitive's scope.
