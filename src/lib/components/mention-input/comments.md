# mention-input comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## MentionInputRoot.svelte

- Bits UI 2.23 ships no mention/autocomplete-on-caret primitive (its Combobox is a closed input+list
  pair with no in-text trigger scanning), so the family is hand-rolled on standard elements: a wrapper
  div, an `<input>` or `<textarea>` in `MentionInput.Field`, and a CSS-anchor-positioned
  `role="listbox"` panel.
- The wrapper div owns the caret geometry through one `cssVars` attachment that writes `--anchor`,
  `--offset`, `--px` and `--py`. Those are consumed by existing registry classes only: `.at-pointer`
  on the zero-size caret span (fixed at `--px`/`--py`, named by `--anchor`) and `position-area` on the
  `.floating` panel plus the `--offset` margin of `.at-bottom-start` / `.at-top-start`. Custom
  properties inherit, so parts rendered inside the root (the popup) resolve the same anchor without
  re-declaring it.
- The caret span is mounted only while both `open` and a measured caret box exist. When the box is not
  measurable (SSR, zero-size field) no element carries `--anchor`, `position-anchor` resolves to none
  and the `.floating` panel falls back to its static position directly under the field content — a
  sane unanchored default.
- Mention triggering is caret-scanning, not regex-over-text: `findMentionTrigger` in
  `mention-input-tokens.ts` walks backwards from the selection start up to `maxQuery` chars, requires
  a boundary before the symbol, allows one space inside the query and aborts at a newline (or when the
  selection is not collapsed).
- Once a trigger match exists the popup opens for any non-dismissed position: `dismissedAt` remembers
  the trigger start after Escape, Tab or an accept, and re-arming requires the caret to leave that
  trigger. This is what stops the popup instantly reopening after the text re-renders.
- `query`, `open` and `value` are bindable and mirrored through `onQueryChange` / `onOpenChange` /
  `onValueChange` so pages can own their option lists; the root never filters options itself — the
  consumer re-renders `MentionInput.Item`s from the bindable query (single source of truth, no
  union-type `bind:` spread issues).
- Accepting inserts `symbol + label` (plus `spaceAfter`), moves the caret behind the token, and mirrors
  the write onto the DOM node directly (`node.value` + `setSelectionRange`) because `MentionInput.Field`
  syncs value and selection from context in a post-render `$effect`.
- Keyboard contract lives on the field element and is routed through `ctx.keydown`: ArrowUp/ArrowDown
  step the highlight (clamped or wrapped by `loop`), Enter accepts the highlight (Shift+Enter passes
  through when multiline, IME composition is respected via `isComposing`), Escape dismisses the popup
  without leaving the field, and Tab dismisses and moves on. All other keys, including ArrowLeft and
  ArrowRight, keep their native caret behaviour.
- The polite live region under the root announces the `mentionStatus` count text (e.g. "3 matches for
  ada"), so screen-reader users hear the filter result without the popup stealing focus.
- Options register `{ id, value, label, detail, disabled, node }` into an ordered registry; the first
  usable row is highlighted whenever the query or option set changes, and `aria-activedescendant` on
  the field (not focus moves) tracks it.

## MentionInputField.svelte

- Renders `<input>` or `<textarea>` from the root's `multiline` flag and takes over value syncing: the
  DOM value is written in an `$effect` (not `bind:value`) and the selection range is restored from
  `ctx.selection()` whenever the root rewrote the text, so accept-time caret placement survives
  Svelte's own value update.
- The control carries `role="combobox"` with `aria-expanded`, `aria-controls`, `aria-autocomplete="list"`,
  `aria-haspopup="listbox"` and `aria-activedescendant` — the ARIA 1.2 combobox pattern with a popup
  listbox. `role="textbox"` would be the input's default and cannot express the popup, hence the
  explicit combobox role; `svelte-ignore` is banned, and this markup passes the a11y rules because the
  role is applied to a natively interactive element.
- Caret position is pushed to the root on `input` (via `setText`), and on `keyup`, `click` and
  `select` (via `refresh`), covering arrow-walking, mouse placement and keyboard selection ranges.
- `focusIn`/`focusOut` gate the trigger: an unfocused field never opens the popup.
- `aria-describedby` chains the root's status live region first, then the consumer's `describedBy` ids.
- `setFieldNode` bumps the root's `seq` read-modify-write, so the binding effect calls it through `untrack` in both directions; untracked, the effect depends on the signal it writes and the page dies in `effect_update_depth_exceeded` on hydration.

## MentionInputPopup.svelte

- Only mounted while `ctx.open()`. The placement class pair comes from
  `MENTION_FIELD_PLACEMENTS` (`floating at-bottom-start` / `at-top-start`); `.floating` already carries
  `position-try-fallbacks: flip-block, flip-inline`, so `auto` behaves like flip-aware bottom.
- Entrance motion uses `.anim-in` rather than `.pop` because `.pop` only reveals through an `.open`
  class (or `:popover-open`/`[open]`) toggled *after* mount, which conditional mounting cannot do
  without an extra frame.
- `maxHeight` reuses the listbox frame recipe (`max-h-* scroll-y scroll-thin overflow-hidden`) so the
  option viewport behaves exactly like other collection popups.
- `data-anchored` mirrors `ctx.anchored()` for styling hooks and debugging; the panel itself never
  writes a `style` attribute.

## MentionInputItem.svelte

- Same registration contract as `Listbox.Item` — rows are `role="option"` divs with `tabindex="-1"`,
  reached through the field's `aria-activedescendant`, never themselves focusable.
- `onpointerdown` calls `preventDefault()` so tapping a row never blurs the field (which would collapse
  the trigger and unmount the popup before the click lands). Hover moves the highlight only for
  `pointerType === 'mouse'`.
- Highlighting paints `bg-panel weight-500`; disabled rows take `text-muted` and are filtered from the
  root's navigable list.
- The `detail` line renders under the label in a `.box` (column) stack; both lines truncate.

## MentionInputEmpty.svelte

- Self-gates on `ctx.optionCount() === 0`, so pages can keep it inside the popup next to the
  `{#each}` of filtered items without an extra conditional. The root only opens the popup for a zero
  option list when `showWhenEmpty` is set.

## mention-input-tokens.ts

- `findMentionTrigger` scans backwards instead of regex-matching the whole value: regexes over
  free text re-match completed tokens (`@ada` mid-string) and misreport the active segment; a caret
  walk only ever sees the segment the user is typing.
- Canvas width measurement for the caret box lives in `mention-caret.ts` with a module-level lazily
  created 2d context; it wraps like the textarea using a limit derived from the node's client width.
  When no canvas is available (SSR) `caretBox` returns null and the root falls back to the field rect.

## FRACTALSTYLER GAPS

- The wave brief vocabulary table lists `.col`, `.between` and `.clip`, but the registry actually
  exposes `.box` / `.column`, `.xbetween` / `.ybetween` and `.overflow-hidden`; this family uses the
  registry spellings.
- No `.pointer-events-none` utility; the caret anchor span cannot be marked non-interactive from a
  class. Worked around for free because `.at-pointer` already ships `pointer-events: none`.
- No popup entrance class that plays on mount-and-stay (`.pop` needs a post-mount `.open` toggle);
  `.anim-in` is the workaround and gives no exit animation. Exit is therefore instant.
