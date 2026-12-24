# theme-switch comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## theme-switch-tokens.ts

- `THEME_MODES`: The ordered set a switch walks by default, light first so the cycle ends on `system`.
- `MODE_ICONS`: Maps each mode onto a `@fractaldesign/icons` glyph; the library ships no inline SVG.
- `isThemeMode`: Narrows a `localStorage` or `StorageEvent` string before it is trusted as a mode.
- `resolveMode`: Collapses `system` to the media-query result; only the collapsed value is ever stamped on the DOM.
- `stepMode`: Wraps around the ordered set in either direction so `step={-1}` walks backwards.

## context.ts

- Shares the live mode, the resolved mode, the ordered set and the option registry with every part. The fallback context keeps `Toggle`, `Group` and `Option` renderable outside a `Root`.

## ThemeSwitchRoot.svelte

- Owns the theme contract this repo already uses: `src/app.html` and the shell read `data-mode` off `<html>` and restore it from the `fractalsvelte-ui-mode` `localStorage` key, so the root writes exactly those two places. `attribute` and `storageKey` let another app expose its own contract instead.
- The write happens in an `$effect`, so nothing touches `document` or `matchMedia` during prerendering, and `target` can point the same logic at a subtree for a scoped preview.
- Cross-tab sync listens for `storage` on the same key; the browser fires that event only in the *other* tabs, which is what keeps two windows coherent.
- `restore` is opt-in because an instance bound to a parent's state must not overwrite that parent on mount; uncontrolled instances should turn it on.
- `onModeChange` fires outside the effect's dependency tracking and never on the first run, so a callback that writes state cannot loop the theme write.

## ThemeSwitchGroup.svelte

- `role="radiogroup"` frame reusing the segmented-control furniture: `.pad-xs`, `.mincurved`, `.bg-panel`, `.border-subtle`.
- The group carries no key handlers; each option handles its own arrows, which keeps every interactive handler on a focusable `<button>`.

## ThemeSwitchOption.svelte

- `role="radio"` on a real `<button type="button">` with `aria-checked`, so it needs no focus-trap library.
- Only the current option is a tab stop (`tabindex` 0 versus -1), matching the radiogroup pattern; ArrowLeft/Right/Up/Down, Home and End move the selection and then move focus with it.
- `register` is an attachment that hands its element to the root, which is how `focusOption` can follow the selection after a keyboard move.
- The active option adds `.selected`, and because `data-variant` is stamped by `buildButtonAttrs`, Fractalstyler paints the selected state without a bespoke class.

## ThemeSwitchToggle.svelte

- Single-button cycle: the glyph shows the mode that is *current*, the accessible name announces the mode that is *next*, which is what a screen-reader user needs before activating it.
- `onclick` runs first and `preventDefault()` cancels the cycle, so a consumer can guard or log the interaction.
- `step` allows a two-rung switch (`['light', 'dark']`) to behave as a plain dark-mode toggle while still going through the same ordered set.
