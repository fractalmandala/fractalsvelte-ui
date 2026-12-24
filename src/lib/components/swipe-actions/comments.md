# swipe-actions comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## General

- Bits UI 2.23 ships no swipe gesture primitive and the reference implementation
  (`packages/svelte-arcui/src/lib/components/swipe-actions/`) is a CSS-module design, so this family is
  hand-rolled on standard elements: `ul[role=list]` + `li` clip + a flex track that is translated by a
  runtime number. The gpui package has no swipe component to port, only the arcui behaviour spec.
- Geometry without CSS files: the track carries `.motion` and a `{@attach cssVars(() => ({ '--mx':
  offset }))}` writing the unitless pixel number that `.motion` already consumes
  (`translate: calc(var(--mx, 0) * 1px) ...`). The snap animation comes from `.lift`, which
  transitions exactly that translate with the theme spring; while dragging, `.lift` is removed from the
  class array so the track follows the pointer 1:1. No `style=` anywhere.

## SwipeActionsRoot.svelte

- One `openId` claim in context keeps at most one row revealed at a time: a row that snaps open claims
  the group, every other revealed row sees `ctx.isClaimed(rowId)` turn false and settles closed.
  Standalone rows (no Root) get the fallback context where every claim succeeds.
- `role="list"` is restated on the `ul` because Fractalstyler's ul reset removes list markers and
  Safari drops the implicit role when list-style is none.

## SwipeActionsRow.svelte — pointer contract

- `pointerdown` on the content area (not the li) starts the gesture and immediately
  `setPointerCapture`s on the content element, so the drag survives the pointer leaving the row.
- The gesture refuses to start when the original `event.target` is inside
  `button, a, input, textarea, select, label, [data-no-swipe]`, so links and controls inside the row
  content stay clickable.
- Track geometry is measured, not hardcoded (arcui's 76px is gone): an `$effect` sums
  `offsetWidth` of the `[data-swipe-side]` buttons. The rest position is `-leadW`, the bounds are
  `[-leadW - trailW, 0]`: at rest the content is flush left, leading buttons sit parked off the
  left edge, trailing buttons off the right edge.
- Rubber banding: travel beyond either bound is damped to `0.3x`, capped at 56px of overshoot
  (`swipeRubber`), and on release the offset always re-clamps — the row can never be left in a
  stretched position.
- Release logic: past `threshold` px of travel toward a side that has actions, the row snaps fully
  open on that side; with `fullSwipe`, releasing past 85% of that side's measured width instead runs
  the side's first action and closes. Otherwise it snaps back to whatever state it was in.
- A document-level capture-phase `pointerdown` listener (mounted only while revealed) closes the row
  when the user presses outside it.

## SwipeActionsRow.svelte — keyboard and touch equivalent (no-swipe operation)

- The row must be fully operable without ever swiping, and it is:
  1. The content div is `role="group" tabindex="0"` with `aria-label={label}` — Tab stops on the row.
  2. While the row is focused, ArrowLeft reveals the leading side and ArrowRight reveals the trailing
     side (pressing the same arrow again hides it); Enter toggles the primary side (trailing when it
     exists); Escape hides the revealed actions and returns focus to the content.
  3. The actions are real `<button type="button">` elements that are always in the tab order. Tabbing
     from the content into a parked off-screen button fires `focusin`, and the row auto-reveals that
     side — keyboard users see exactly what they are about to run. Enter/Space on a button runs
     `onSelect` and closes the row unless `keepRow`.
  4. `aria-describedby` points at an `sr-only` hint stating the swipe and keyboard contracts, so
     screen-reader users hear the operation modes on focus.
- Touch: the same pointer events drive touch drags. See FRACTALSTYLER GAPS for the missing
  touch-action utility; without a gesture lock the row still works because drags need a horizontal
  intent (the gesture only starts from non-interactive targets and short taps settle back to rest).

## SwipeActionsRow.svelte — styling notes

- Action buttons reuse `src/lib/internal/button-props.ts` (`buildButtonClasses` +
  `buildButtonAttrs`), so they are ordinary themed buttons; `tone` maps to the registry button
  variants via `SWIPE_VARIANT` (neutral → secondary, accent → themed, then info/success/warning/danger).
  No raw colour literals anywhere.
- The clip is the `li` (`overflow-hidden mincurved`); the content carries `bg-surface` so the parked
  buttons read as "under" the row rather than showing through.
- `cursor-grab` / `cursor-grabbing` advertise the gesture only when the row has actions.

## swipe-actions-tokens.ts

- `SWIPE_RUBBER_FACTOR` (0.3) and `SWIPE_RUBBER_LIMIT` (56px) implement the rubber band curve as a
  linear damper with a hard cap — cheap, stable under fast pointer moves, and it reads correctly when
  released.
- `SWIPE_FULL_RATIO` (0.85) is what fraction of a side's measured width must be visible at release for
  a full-swipe to fire that side's primary action.

## FRACTALSTYLER GAPS

- No touch-action utilities beyond `.touch-none` (kills vertical page scroll on the row) and no
  `.touch-pan-y`; the row therefore ships no touch-action class. A dedicated `.touch-pan-y` is the
  ask back to fractalstyler.
- No fixed-width ladder for the parked action buttons (arcui hardcoded 76px in a CSS module); handled
  by measuring content-driven widths instead, which is arguably the correct fix, not a workaround.
- No `.pointer-events-none` class exists to inert the parked buttons while closed; deliberately not
  worked around — they stay focusable, which is the keyboard reveal path.
- No class exposes a per-instance spring duration for the snap; `.lift`'s token-driven spring is the
  only legal animation source, so snap timing follows `--spring-ms` globally.
