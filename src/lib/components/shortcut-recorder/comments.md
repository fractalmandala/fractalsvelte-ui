# shortcut-recorder comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## shortcut-recorder-tokens.ts

- `ShortcutChord` is the structured half of the value contract: `value` is the stable, serialisable id string (`mod+shift+k`) while `labels` and `display` are the already platform-resolved rendering, so a consumer never re-derives glyphs.
- `mod` is deliberately a *semantic* modifier rather than a physical one — macOS maps it to ⌘, every other platform to Ctrl — which is why a stored chord survives a change of keyboard.
- `keyCodeId` prefers `event.code` over `event.key`, so a chord recorded on an AZERTY or Dvorak layout reproduces the same physical key, and shifted punctuation does not leak `?` into the id.
- `normalizeShortcut` returns `null` for a modifier-only sequence, which is the mechanism behind "modifier-only must not commit": the trigger calls `begin()` instead.
- `parseChord` accepts the common aliases (`cmd`, `command`, `super`, `win`, `option`, `control`) so hand-written or imported bindings render without a migration step.
- `ariaShortcuts` translates a chord back into physical names for `aria-keyshortcuts`, because that attribute is specified against the real keys, not the ⌘ glyphs.
- `HINT_TONE_TEXT` is a lookup onto the shared `TextColor` union instead of a bespoke class list, so the hint respects the same status ink as the rest of the library.

## context.ts

- Carries getters rather than raw values so every part reads the live state without a re-render contract, and exposes the five mutations (`begin`, `commit`, `commitEmpty`, `cancel`, `reject`) that the child parts need.
- `FALLBACK_CONTEXT` keeps `Chord`, `Clear` and `Hint` renderable outside a `Root` — they degrade to an empty, non-interactive display instead of throwing.

## ShortcutRecorderRoot.svelte

- The field frame reuses `.field`, `.border`, `.bg-input` and the shared `size`/`shape` rungs, so the recorder reads as a form control next to `Input` and `Combobox` without any bespoke CSS.
- Validation lives here rather than in the trigger: `requireModifier` and `reserved` are policy about the *value*, so `guard()` rejects with a danger hint and leaves the previous chord untouched.
- `chord` is derived from `detail` first and `value` second, which allows either half of the bindable pair to be the source of truth for a given app.
- The platform is detected inside an `$effect` because `navigator` does not exist while SvelteKit prerenders the page.
- Status messages are layered (`notice` over `recordingText` over `helper`) so the live region only ever announces one thing.

## ShortcutRecorderTrigger.svelte

- A real `<button>` with `aria-pressed` marking capture: it is focusable, reachable by keyboard and announces state, so no separate a11y layer is needed.
- Escape cancels, Backspace/Delete clear, Tab is deliberately left unhandled so focus can still leave the widget, and `event.repeat` is swallowed to stop a held key from re-committing.
- Pressing a modifier alone flips the recorder into capture mode but never commits, so ⌘-then-nothing leaves the old binding in place.
- Blur cancels capture, which prevents an abandoned recording from silently stealing the next chord the user types elsewhere.
- `children` receives the recording flag so a consumer can render its own two-state body while still using the built-in key contract.

## ShortcutRecorderChord.svelte

- One `Kbd.Root` per resolved label, so the rendered chord is literally the `kbd` family and inherits its size, shape and surface rungs.
- `value` overrides the recorder's own chord, which makes the part usable as a plain "show me this shortcut" display in settings tables.
- The key list is used as the each-block key material so duplicated modifiers still render in order.

## ShortcutRecorderClear.svelte

- Built on `buildButtonClasses`/`buildButtonAttrs` with `iconOnly` defaulted, i.e. it is a normal ghost icon button that happens to know about the recorder.
- Uses `aria-disabled` plus a JS guard rather than the native `disabled` attribute so the button stays focusable and the recorder's own disabled state remains discoverable by screen readers.
- Blocking on an empty value keeps Clear from announcing a spurious "Shortcut cleared".

## ShortcutRecorderHint.svelte

- Always rendered (text may be empty) with `aria-live="polite"` so the recorder announces "Press a key combination", the committed chord and rejections without stealing focus.
- Tone resolves in the order `tone` prop → recorder status → default muted ink, so a consumer can pin the line to `info` for a permanent explanation.
