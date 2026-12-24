# autocomplete comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## AutocompleteRoot.svelte

- Thin composition over `Combobox.Root` (Bits UI `Combobox` underneath): a text field that suggests
  options as you type, without the trigger button of `Combobox`. `value` and `open` are passed
  through as bindable; the parent can bind either.
- Bits UI treats `inputValue` as a one-way "read-only" override. The root mirrors every
  `onInputValueChange` tick back into its own bindable `inputValue`, so the prop always equals what
  is typed and writing `inputValue = ''` (via the clear button) is a real change Bits applies to
  the DOM input. Pages can also `bind:inputValue` to drive their own filtering.
- `setAutocompleteContext` exposes `type()`, `hasText()`, and `clear()` to descendant parts.
  `clear()` resets both the typed text and the selection (empty string for `single`, empty array
  for `multiple`).

## AutocompleteInput.svelte

- Renders the raw `bits-ui` `Combobox.Input` inside its own field row instead of reusing
  `Combobox.Input`, because that part bakes `border bg-input px-sm` onto the `<input>` itself and
  offers no slots for the leading icon and trailing clear button. Bits wraps the input in a
  floating anchor that renders no extra DOM node, so the `<input>` stays a direct flex child and
  the suggestion `Content` still anchors to it.
- Field chrome follows `Input.Root`: a `field` span carrying `data-size`/`data-shape` plus
  `border bg-input`; fractalstyler's `.field:has([aria-invalid='true'])` selector supplies the
  invalid border tone, so `invalid` only sets `aria-invalid`.
- Trailing affordance priority: `loading` spinner (a `role="status"` span with `anim-spin`) wins
  over the clear button; the clear button only appears while `hasText()` is true.
- The clear button calls the root context's `clear()`; outside a root the context falls back to a
  no-op, so the button simply never appears.

## AutocompleteEmpty.svelte

- Presentational row to render inside `Autocomplete.Viewport` when the caller's filtered list is
  empty. Filtering stays in user code (`$derived` over `bind:inputValue`) exactly like the
  combobox demos, so the part list stays small and honest.

## index.ts

- `Portal`, `Content`, `Viewport`, `Group`, `GroupHeading`, `Item`, and `Arrow` are re-exported
  verbatim from the sibling `Combobox` namespace (which itself shares the listbox parts in
  `src/lib/internal/listbox/`), so both families style dropdowns identically.

## context.ts

- `createContext` getters throw without a provider, so the module adds a `has()` guard plus a
  static fallback object that keeps a lone `Autocomplete.Input` renderable and icon-only.
