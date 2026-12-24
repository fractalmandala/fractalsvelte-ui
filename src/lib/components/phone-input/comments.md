# PhoneInput

E.164 phone input with an inline country picker on the Input family's field recipe. The visible `<input type="tel">` always shows the selected country's national formatting; `value` and the form submission are always E.164, so formatting never leaks into state.

## PhoneInputRoot.svelte

- The field shell reuses the `Input.Root` token recipe (`field border bg-input px-sm` + `input wfull hfull min0` + `data-size`/`data-shape`) with the country trigger and validity check as flex children, exactly like the other in-field-control families in this repo.
- Country picker is a real combobox: `role="combobox"` search input, `role="listbox"` option rows, `aria-activedescendant`, full arrow/Page/Home/End/Enter/Escape keyboard, and outside-pointerdown close. It expands inline in the document flow instead of floating, which keeps the family zero-CSS (no positioning layer, no `style=`).
- Typing is digit-first: every edit is reduced to digits, clipped to the country's pattern lengths, then re-rendered from the pattern. Caret position is restored by counting digits before the caret (`caretAfterDigits`), so separators can be typed or deleted without fighting the user — Backspace/Delete skip separators intelligently.
- Paste and typing handle international forms: a leading `+` or `00` triggers longest-dial-prefix matching against the pool (with `+1` area-code disambiguation for NANP), so pasting `+44 20 7946 0958` switches the country automatically.
- The trigger key is also a shortcut: pressing `+` anywhere in the input opens the picker seeded with the query.
- `data-open`, `data-active`, and `data-slot` hooks are exposed for testing; the success check icon is aria-hidden because status is announced via the sr-only live region instead.

## phone-input-tokens.ts

- 46-country table (iso, dial, national patterns, trunk prefix, example, NANP area-code subsets). Patterns use `#` per digit; multiple patterns model countries with variable-length numbers (GB, JP, KR, IN).
- `splitTrunk` strips the national trunk prefix (`0` in most of Europe, `1` in NANP) and `toE164` re-adds the dial code, which is where `01234 567890` and `+441234567890` reconcile to the same stored value.
- `resolveInternational` drops a bogus trunk prefix after a dial code (`+44 0…` → national part without the leading zero) and only returns countries present in the given pool.
- `formatNational` prints separators only while digits follow them, so an incomplete `+44 20 ` never shows trailing formatting noise.
- Kept separate from the component so the parse/format rules can be unit-tested and the country table extended without touching Svelte.

## Port notes (arc seed)

- Seed: `svelte-arcui/src/lib/components/phone-input` (+ its `phone-input.data.ts`).
- Kept: the country-table shape, digit-cap model, caret-after-digits restore, international paste auto-detection, search-by-name-or-dial picker semantics.
- Changed: the seed used a floating Combobox portaled out of the field; here the panel expands inline to avoid any positioning CSS. E.164 became the bound value (the seed emitted the formatted string), and validation became built-in-but-optional (`validate`) instead of caller-supplied only.
- Dropped: the seed's flag image sprites (emoji flags, aria-hidden), and its per-country CSS classes.
