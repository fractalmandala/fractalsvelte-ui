# NumberField

A single-line numeric field: a real `<input role="spinbutton">` framed with the Input family's field recipe (`field border bg-input`), stepped by two real `<button>` parts, and formatted per locale with `Intl.NumberFormat`. There is no Bits UI `NumberField` primitive, so this family owns its numeric behavior outright, mirroring the `Input.Root` shell so it sits beside plain inputs in any form without visual drift.

## NumberFieldRoot.svelte

- `value`/`internal`: the field supports both binding and uncontrolled use. `value` is a bindable `number | null` that starts as `undefined`; while unbound, commits land in the per-instance `internal` state seeded from `defaultValue`, so nothing needs a module-level store (PITFALLS 8).
- Empty vs zero: `null` means "no number yet" and renders an empty input. The first step from empty commits `±step` clamped into bounds, so a `min = 0` field steps from empty to `0`, not to `1`.
- Step grid: values snap to the grid anchored at `min` (or `0` when `min` is infinite) in multiples of `step`. Off-grid typed values move to the next grid line in the direction of travel, so `step = 0.25` with a typed `0.1` increments to `0.25`, not `0.35`. Floating-point drift is scrubbed by rounding to the derived decimal count.
- Decimals and fraction digits: fraction digits default to the precision of `step` and `min` combined, so `step = 0.01` shows two decimals with no `formatOptions`. The overrides in `formatOptions` win when present, including `useGrouping: false`.
- Locale: `locale` defaults to a fixed `'en-US'` rather than the runtime locale so server and client HTML render identical digits (SSR-safe). The same locale decides which group/decimal separators the input accepts: they are extracted via `formatToParts`, so typing `1.234,5` in `de-DE` parses as `1234.5`.
- Typing model: while focused and edited, the raw draft text is what shows (formatted replacement mid-typing fights the caret). Every keystroke filters out characters outside the locale's digit/group/decimal set (and a minus sign when `min < 0`), then commits live when the parsed draft is in-bounds and already on the step grid; anything else waits for blur or Enter, which snaps and clamps. Escape aborts the draft.
- Limits: overshooting `min`/`max` clamps and announces "… is the maximum/minimum" through the polite live region; the step buttons also flip `aria-disabled` at the edge but stay clickable so the announcement still fires. `invalid` is the external flag; the field itself never guesses validity.
- Keyboard: ArrowUp/ArrowDown move one `step`, Shift+Arrow and PageUp/PageDown move `largeStep` (default ten steps) and repeat while held; Home/End jump to the bounds when no draft is open; Enter without a draft selects all digits.
- Hold repeat: pressing a step button steps once, then repeats after 420 ms with a 160→40 ms acceleration, stopping at a limit. `data-pressed` marks the direction for styling hooks.
- Forms: `name` renders a hidden input carrying the raw unformatted number (locale-independent on purpose), `required` and `readonly` pass through to the real input.

## NumberFieldInput.svelte

- The visible `<input type="text">` (never `type="number"`: native number inputs ignore locale, clamp silently, and expose scroll-wheel surprises). `role="spinbutton"` plus `aria-valuenow/min/max/valuetext` are kept on it; `inputmode` is derived from the bounds and decimals (`numeric`, `decimal`, or `text` once a minus sign is legal).
- `tabular-nums` keeps digits from jittering while stepping; the alignment class comes from the Root's `align` prop.
- Attaches itself to the Root through the context so step buttons and the Root's `inputRef` always see the live element even in custom layouts.

## NumberFieldDecrement.svelte / NumberFieldIncrement.svelte

- Real `<button type="button">` elements with generated accessible names ("Decrease"/"Increase", overridable via `label`), `aria-controls` to the input, and pointer-driven hold repeat. Mouse `pointerdown` prevents default focus stealing; keyboard activation arrives as a click with `detail === 0` and takes the single-step path.
- Icons come from `@fractaldesign/icons` (lucide minus/plus); `children` replaces the glyph entirely.
- Button classes follow the house bare-button recipe (`bare row xcenter ycenter square … press focus-ring`) since the buttons live inside the field frame, matching how internal listbox buttons are styled; this deliberately avoids the standalone `Button.Root` outline/ghost chrome.

## context.ts

- Shares the Root's state getters and action functions with the Input and step-button parts, so a custom `children` layout can place any part anywhere inside the field. Unlike `pin-input`'s context (which tolerates absence), this one throws: the parts are meaningless without a Root.

## Port notes (arc seed)

- Seed: `svelte-arcui/src/lib/components/number-field`. Kept: draft-editing model, locale separator recognition, step grid snapping, hold repeat, limit announcements, affix functions, `null`-less empty semantics upgraded to an explicit empty state.
- Dropped from the seed: the label-as-scrub-handle drag (needs `cursor: ew-resize` and pointer-lock affordances that have no Fractalstyler token), the transient "limit note" beside the label (replaced by the live-region announcement), and the strain tint.
- `class`/`fieldClass` split follows the Input family rather than the seed's single root class.
