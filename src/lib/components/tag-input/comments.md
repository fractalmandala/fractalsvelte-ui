# tag-input comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Composition

`TagInput.Root` is a single-part field family (alias `token-input`). It owns a bindable `string[]` and renders each entry as a chip built from Fractalstyler's `.tag` and `.tag-remove` primitives, consistent with the `Badge` family's attribute styling (`data-variant`, `data-tone`, `data-shape`, `data-text-size`). The uncommitted text lives in a real `<input>` so typing, caret movement, autocorrect and mobile keyboards keep working natively.

## TagInputRoot.svelte

- Field frame: the whole control is a `<label>`; clicking the frame focuses the inner input, so a blank click cannot blur-commit the draft unexpectedly.
- `value`: bindable; every mutation assigns a fresh array so the parent's binding stays reactive.
- `max`: enforced on single commits and on paste batches alike; over-limit entries are refused and announced, never silently dropped.
- `allowDuplicates`: duplicate detection is case-insensitive on trimmed text; a rejected duplicate instead selects the existing chip so Backspace can remove it.
- `invalid`: adds `is-invalid` to the frame and `aria-invalid` to the input; the caller decides the validation rule.
- Keyboard map: `Enter`/`,` commit the draft; `Backspace` on an empty input at position 0 selects the last chip and a second press removes the selected chip (two-step delete guard); `ArrowLeft`/`ArrowRight` walk the selection when the draft is empty; `Delete` removes the selected chip; `Escape` clears the selection; blurring commits the draft and clears the selection.
- `onkeydown`/`onpaste`/`onblur`: caller handlers are invoked before the built-in map; calling `preventDefault()` in them skips the tag behaviour for that event entirely (blur even keeps the draft uncommitted).
- Paste: pastes containing commas or newlines are split into multiple tags in one commit; plain pastes fall through to the input's native behaviour.
- Focus management: chip buttons `preventDefault()` on mousedown so clicking a chip never blurs the input (which would commit the draft); removing via the chip button refocuses the input afterwards.
- Announcements: add, remove, select, duplicate-rejection and limit-rejection are mirrored into a polite `aria-live` region so the two-step delete is perceivable without sight.
- Rest props: forwarded onto the inner `<input>` (with `value`, `size`, `multiple`, `list` omitted from the type so the array binding and height rung own those names).
