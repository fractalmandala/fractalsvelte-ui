# PasswordField

Single-line password input on the Input family's field recipe, with a real `<button type="button">` reveal toggle inside the frame. The toggle switches the input's `type` between `password` and `text` — never a shadow copy — so password managers, autofill, and native validation keep working.

## PasswordFieldRoot.svelte

- Same shell tokens as `Input.Root` (`field border bg-input px-sm`, `data-size`, `data-shape`, inner `input wfull hfull`) so a PasswordField is indistinguishable from a plain Input in a form; the toggle is an extra flex child, which is why the field row carries `row ycenter gap-xs` while a plain input frame does not.
- `value` and `visible` are both bindable: bind them for controlled use, or leave them alone and the component manages them locally (Svelte 5 `$bindable` props are locally writable when unbound — no internal/mirrored state needed).
- `autocomplete` defaults to `'current-password'` per the Autofill spec; signup forms should pass `'new-password'`. This default is the main correctness upgrade over the arc seed.
- `data-visible` ("shown"/"hidden") only appears after the first toggle so passive fields never get state-flavored attributes, matching the seed's `data-reveal` idea in a `data-*` hook instead of CSS-module classes.
- `showToggle={false}` renders just the framed input for layouts that want one global reveal control.

## PasswordFieldToggle.svelte

- Real `<button type="button">` with an always-present accessible name: `aria-label` alternates between `showLabel` ("Show password") and `hideLabel` ("Hide password") as the state flips, and `aria-pressed` mirrors visibility, so screen readers get both the name and the toggle state.
- Icons are `luEye` / `luEyeOff` from `@fractaldesign/icons` rendered through the shared `Icon` component — no inline SVG (gate rule).
- Button classes follow the house in-field button recipe (`bare row xcenter ycenter square shrink-0 … press focus-ring text-muted`), the same pattern as the listbox scroll buttons, rather than standalone `Button.Root` chrome.
- `children` snippet replaces the glyph with custom content and receives `{ visible }`; `showLabel`/`hideLabel` cover localization without touching the Root.

## context.ts

- Shares `visible`, `disabled`, and `toggle` from the Root to any `PasswordField.Toggle`, including one placed manually outside the default layout. Throws when used outside a Root, since a floating toggle has no field to reveal.

## Port notes (arc + negentropy seeds)

- Seeds: `svelte-arcui/src/lib/components/password-field`, `negentropy-ui/src/lib/components/password-input`.
- Kept: type-swap reveal, `aria-pressed` toggle semantics, `data-reveal` hook (renamed `data-visible`), bindable visibility, separate Control part.
- Dropped: the seeds' hand-drawn eye SVG (icons library instead), the monolithic single-component API (split into Root + Toggle parts so custom layouts can place the button anywhere), and negentropy's `sm/md/lg` size aliases (canonical `Size` rungs instead).
