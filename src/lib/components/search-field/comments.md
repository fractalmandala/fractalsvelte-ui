# search-field comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## SearchFieldRoot.svelte

- A single honest part: one real `<input type="search">` inside the same field chrome as
  `Input.Root` (a `field` span carrying `data-size`/`data-shape`), decorated with the affordances a
  search box always needs: leading search icon, trailing clear button, loading spinner, and an
  optional static shortcut chip.
- The clear button is a real `<button type="button">` with an `aria-label`; clicking it empties the
  bindable `value` and returns focus to the input, so keyboard flow is uninterrupted.
- Trailing affordance priority: `loading` spinner wins over the clear button, which wins over the
  `shortcut` chip, so only one ever occupies the end slot. The spinner span carries
  `role="status"` and the input gets `aria-busy` while searching.
- `invalid` only sets `aria-invalid`; fractalstyler's `.field:has([aria-invalid='true'])` rule
  recolours the border, so no class juggling is needed.
- `onsubmit` fires on Enter keydown. Because the input keeps `type="search"`, wrapping the field in
  a native `<form>` still gives real form submission for free; the callback simply observes the
  current value without calling `preventDefault`.
- All other props (name, required, autocomplete, maxlength, event handlers…) are native input
  attributes forwarded untouched through `...restProps`.

## index.ts

- Exported as the `SearchField` namespace with a single `Root` part; the registry alias
  `search-input` maps to this same family folder and is folded by the orchestrator.
