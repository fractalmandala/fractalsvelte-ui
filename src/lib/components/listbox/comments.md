# listbox comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## ListboxRoot.svelte

- Bits UI 2.23 ships no standalone listbox primitive (its `Select`, `Combobox` and `Command` listboxes
  all require their own root context), so this family is hand-rolled exactly like the listbox inside
  `src/lib/components/phone-input/PhoneInputRoot.svelte`: one focusable container carrying
  `role="listbox"` plus `aria-activedescendant`, and option rows that are selectable but never
  themselves the focused element.
- The root element doubles as the scroll viewport (`maxHeight`, `pad`, `shape` frame it) so the
  component stays a single ARIA node; hidden form inputs and the polite live region are rendered as
  sibling nodes of the fragment instead of an extra wrapper div.
- Options register themselves through context in document order. Navigation, typeahead and
  announcements all read that ordered registry, and disabled entries are filtered out of a separate
  `usable` list so a disabled row can never receive the highlight.
- Selection follows the ARIA listbox "focus selects" variant by default (`selectOnFocus`). Turning it
  off gives the manual variant where arrows only move the highlight and Enter, Space or click commit.
  Multi-select treats Enter and Space as additive (toggle) and plain click as replacement, with
  Ctrl/Cmd click and Shift+Arrow extending the selection from `anchorId`.
- `PageDown` / `PageUp` derive their stride from the measured row height against the root's client
  height (`pageSize()`), falling back to five rows when nothing is measurable yet (SSR or an empty list).
- Typeahead accumulates printable characters into `buffer` with a `LISTBOX_TYPEAHEAD_MS` reset timer
  and searches from the entry after the current highlight, wrapping at the end. `Escape` clears the
  buffer and the highlight; `Tab` is deliberately left unhandled so focus can leave.
- Focusing the listbox positions the highlight on the selected option (or the first usable one)
  without committing a selection, so keyboard users never lose their prior choice.
- Blurring outside the root drops `aria-activedescendant` rather than leaving a dangling highlight.
- `name` renders one hidden input per selected value, which is why `Listbox.Root` owns a fragment
  instead of a single element.

## ListboxItem.svelte

- Registers `{ id, value, label, disabled, node }` in an `$effect` so the row unregisters itself when
  it is removed by filtering; `id` is derived from the root's `$props.id()` through `ctx.uid(value)`
  which is the exact string the root publishes as `aria-activedescendant`.
- Rows are `role="option"` divs with `tabindex="-1"`: reachable by assistive tech, never a tab stop.
  `onpointerdown` calls `preventDefault()` so clicking does not steal focus from the listbox, and the
  root re-focuses itself inside `activate()`.
- Hover only moves the highlight for `pointerType === 'mouse'`, so touch taps do not leave a stale
  `bg-panel` row behind.
- The selected row swaps to `text-theme weight-500`; disabled rows take `text-muted` and are skipped
  by the root's navigation list.
- Registration runs through `untrack`: `register` reads and writes the entry list, so an untracked call keeps the item's `$effect` from depending on state its own body mutates. Without it the effect self-invalidates into `effect_update_depth_exceeded` and the whole bar renders blank in the browser while prerender still emits healthy HTML.

## ListboxGroup.svelte

- `role="group"` container. When a `Listbox.GroupHeading` descendant mounts it claims the group's
  `aria-labelledby`; otherwise the `label` prop becomes `aria-label`, and if there are no children at
  all the group renders the label as its own heading paragraph.

## ListboxGroupHeading.svelte

- The heading is the group's accessible name, so the element keeps its own id and registers it with
  the enclosing group instead of duplicating the text into `aria-label`.

## ListboxSeparator.svelte

- Marked `role="presentation"` and `aria-hidden="true"`: a listbox owns option and group children, so
  the rule has to stay out of the accessibility tree while still being visible.

## ListboxEmpty.svelte

- Presentational row for the "no options match" case. Filtering lives in caller code (a `$derived`
  over their own query state) exactly like `Autocomplete.Empty`, so the listbox never has to own a
  search field.

## ListboxValue.svelte

- Reads the root's selection through context and resolves labels from the registered options, so it
  must be rendered inside `Listbox.Root`. It is presentational (`role="presentation"`) because a
  listbox may only own options and groups; the same information is already announced per option.
- `max` plus `moreLabel` collapse long multi-selections into `+N`.

## context.ts

- `createContext` getters throw without a provider, so both the listbox and the group context expose
  a `has()` guard plus a static fallback: an orphan `Listbox.Item` still renders as an inert,
  unselected option row and an orphan `Listbox.GroupHeading` still renders its text.

## listbox-tokens.ts

- `maxHeight` maps onto the existing `max-h-*` rungs and only adds `scroll-y scroll-thin
  overflow-hidden` when a cap is chosen, keeping every class in the Fractalstyler registry.
