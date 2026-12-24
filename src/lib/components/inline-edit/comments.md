# inline-edit comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## InlineEditRoot.svelte

- Bits UI has no inline-edit primitive, and neither does the svelte-arcui port's markup, so this family
  is the arc behaviour (`packages/svelte-arcui/src/lib/components/inline-edit`) re-expressed on
  standard elements: a four-phase machine (`idle`, `pending`, `saved`, `failed`) driving two mutually
  exclusive children.
- The value is the only source of truth. `value` is bindable and written optimistically on commit, so a
  caller who never passes `onSave` still gets a plain in-place editor; a rejected promise restores the
  previous string through the same path, which is why `write()` fires `onValueChange` on both directions.
- Re-entry is blocked by `pending` in three places: `begin()` refuses to open, `submit()` and `cancel()`
  refuse to act, and the display dims itself through `data-pending`. The field is deliberately closed
  while a save runs, because leaving it open would let the draft diverge from the committed value.
- `saveRun` is a monotonic token, not a boolean: two saves in flight (a commit, then a rollback commit)
  must not let the older promise settle the newer state, so every `.then` arm checks its run first.
- `clean()` collapses whitespace for single-line values (`/\s+/g`) but only trims the tail for
  multiline, since inner line breaks are the point of `multiline`.
- Focus is orchestrated here rather than in the parts, through two plain (non-reactive) node holders
  that the parts register into. `begin()` sets `editing` and then awaits `tick()` before touching the
  control, because the field only exists after that render. `close()` mirrors it to hand focus back to
  the display, so a keyboard user is never dropped at the top of the page.
- Failure mode: `focus({ block: 'nearest' })` does not typecheck (`FocusOptions` only carries
  `preventScroll`), so the control is focused with `preventScroll` alone.
- `caret` distinguishes the three ways in: `all` for keyboard activation (`aria-pressed`-free Enter,
  Space, F2, or an external `bind:editing`), `end` for a mouse click, and `start` for callers who want
  the caret before the text.
- The root renders a fragment (wrapper plus a sibling `sr-only` live region) so the status announcements
  survive even when the caller omits `InlineEdit.Message`.

## InlineEditDisplay.svelte

- `role` work is done by the element choice: when `editable` is true the face is a real
  `button[type="button"]` with `aria-label="Edit {label}"`, so screen readers announce an action rather
  than a lump of text; when it is false the same markup renders as a plain `<span>` with no handlers.
- Enter and Space on the button arrive as a click with `event.detail === 0`, which is how the face
  tells a keyboard activation from a mouse click and picks `all` versus `end`. `F2` is handled on
  keydown because that is the ARIA convention for renaming in place.
- The empty value keeps a real, readable affordance instead of collapsing: `emptyText` in
  `text-muted underline-dotted`, which is the only visual hint that the field is writable.
- While pending, the button keeps `disabled` false and uses `aria-disabled`-free `data-pending` plus
  `aria-busy` and `dim`; the guard lives in `begin()`. A disabled button would drop the tab stop mid-save.
- Registration as the root's focus target happens through an attachment, which also unregisters on
  teardown, so an unmounted display can never be handed focus.

## InlineEditField.svelte

- The control is not restyled here: `Input.Root` and `Textarea.Root` are composed directly, which keeps
  the `.field` frame, the `data-text-size` axis and the invalid ring identical to every other form field
  in the library.
- `ref` is a single `HTMLElement` slot fed by an effect that picks whichever element `multiline` mounted,
  and the same effect registers the node with the root; binding a `HTMLInputElement | HTMLTextAreaElement`
  straight through to the two children would not typecheck in both directions.
- The draft flows one way (`value={ctx.draft()}` plus an `oninput` that writes it back), which sidesteps
  the union-binding pitfall the combobox lane documents and lets the root re-clean the draft on cancel.
- Key contract: `Enter` submits (and in multiline, `Shift+Enter` falls through to insert a newline),
  `Escape` cancels and stops propagation so a dialog above the editor does not close instead. `Tab` is
  left alone; it moves focus, the blur path commits, and that is what a form user expects.
- Blur routes through the root's `blur` prop rather than deciding locally, because `cancel` and `ignore`
  are policy the caller owns.

## InlineEditActions.svelte

- Both buttons are built from `src/lib/internal/button-props.ts`, so `data-variant`, `data-size`,
  `data-shape`, `data-text-size` and the pending `aria-busy` pair are produced by the same function the
  `Button` family uses instead of a second copy of that ladder.
- The row only renders while editing, which is also why it needs no click-outside handling.
- The save glyph swaps to `luLoaderCircle` under `anim-spin` while pending; the button stays enabled so
  its focus is preserved, and `submit()` is a no-op while a save is running.

## InlineEditMessage.svelte

- One element covers validation errors and save status. Its `role` follows the content: `alert` while a
  validation error is live, `status` with `aria-live="polite"` for pending and saved announcements.
- Colours come only from the semantic text classes (`text-danger`, `text-success`, `text-muted`) selected
  by the phase, never from a per-message palette.
- Idle copy is hidden with `aria-hidden` instead of being unmounted, so the element keeps the id the
  display and the field point at with `aria-describedby`.

## context.ts

- `createContext` + `FALLBACK_CONTEXT` + `useInlineEditContext()` triplet, matching the listbox and
  chip-group families. An orphan `InlineEdit.Display` renders a read-only face and an orphan
  `InlineEdit.Field` renders nothing, because `editing()` is false in the fallback.
- Every value is a getter, so the parts re-read the machine when the root transitions instead of
  capturing a snapshot at mount.

## inline-edit-tokens.ts

- `INLINE_EDIT_PHASES`, `INLINE_EDIT_CARET_MODES` and `INLINE_EDIT_BLURS` are the shared unions the parts
  and the generated docs read; nothing is exported as reactive state.
- `inlineEditVariantClasses` returns registry-backed class lists (`text-bs weight-600 lh12` for a title,
  `text-md weight-400 lh14` for body copy) rather than a stylesheet, and `inlineEditPhaseText` is the
  single place the announcement wording lives.
