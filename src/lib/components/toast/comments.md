# toast comments

Documentation text lives here because `src/` files carry no comments. Each entry names the file and the member it describes.

## Headless reality

- Bits UI 2.23 ships no toast primitive, so this family is hand-rolled and honest about it: an ARIA `role="region"` viewport, a per-instance controller, timers, pause on hover and focus-within, Escape and swipe dismissal, `z-toast` stacking, and `.overlayed` elevation. No external state machine is claimed or imported.

## toast-controller.svelte.ts

- `createToastController()` keeps all queue state inside the factory call (PITFALL 8: no module-level `$state` singletons); one instance per app surface, passed to `Toast.Root`. Records are treated immutably: every mutation replaces the array so the `$state` proxy notifies.
- `show()` de-duplicates by id: pushing an existing id routes to `update()`, which bumps `version`. `version` is the timer-restart signal consumed by `Toast.Item`.
- `dismiss(id?)` only flips `open` to false; the record leaves the array when `Toast.Item` reports its exit animation finished through `onhidden` (wired in `Toast.Stack`). If no viewport is mounted, records linger closed; apps that need hard cleanup can call `remove(id)` themselves.
- Sticky toasts are normalised to `Infinity` in `show`/`update` (`toastIsSticky`) so consumers never see negative or zero durations.

## ToastRoot.svelte

- The outer div is the viewport: `fixed cover z-toast` plus `box` flex alignment (`ytop`/`ybot` from `side`, `xleft`/`xcenter`/`xright` from `align`). It is `pointer-none` so an idle corner never blocks clicks; only the region itself is `pointer-auto`. `contained` swaps `fixed` for `absolute` to pin inside a positioned shell.
- The inner `<section>` carries `role="region"` + `aria-label`, so screen readers can navigate to the notification area. Individual cards carry `role="status"` (or `alert` for danger) with the announcement semantics.
- Hover and focus-within on the region set a reactive `paused()` in the family context: every toast in the corner pauses its countdown while the pointer or caret is anywhere in the region, not only on the hovered card.

## ToastStack.svelte

- The stack renders the controller queue (managed mode) and, after it, any declarative children. Newest-first storage is rendered newest-top on `side="top"` and newest-bottom on `side="bottom"` by reversing the list for bottom placement.
- Managed records wire `onclose` to `controller.dismiss(id)` and `onhidden` to `controller.remove(id)`, so the exit animation runs before the record leaves the array.
- `limit` caps rendered records independently of the controller's own storage limit.

## ToastItem.svelte

- The lifecycle state machine is `phase: open -> closing -> gone`, driven by the bindable `open` prop. `open` false: the closing phase applies `anim-fade-out pointer-none` for `TOAST_EXIT_MS` (240ms, matching Fractalstyler `--speed3`), then `display-none`, then `onhidden` fires once (guarded by `hiddenFired` so a re-render with a fresh inline callback cannot fire it twice).
- Countdown: one interval effect ticks `remaining` down by `TOAST_TICK_MS` (100ms) only while `open && phase === 'open' && !paused && Number.isFinite(duration)`. `remaining` is read with `untrack` inside the tick so the effect never re-runs from its own writes; the effect restarts (and re-reads `remaining`) whenever `open`, `paused`, `duration`, `phase`, or `version` change. A separate reset effect writes `remaining = autoMs` when the item (re)opens or the record `version` bumps, which is what makes `controller.update()` restart the timer.
- Pause: `paused = hovered || focused || rootCtx.paused()`. Hover/focus-within on the card pauses only that card; the region-level context state pauses the whole stack. Cleanup of the interval effect stops the countdown; the next run resumes from the decremented `remaining`, so no time leaks while paused beyond the final tick granularity.
- Dismissal paths all funnel through `requestClose(reason)`: timer expiry (`timer`), `Toast.Close` (`close`), `Toast.Action` (`action`), Escape on the focused card (`escape`), and a horizontal pointer flick of `TOAST_SWIPE_THRESHOLD` px (`swipe`). `dismissible={false}` blocks the close button, the swipe, and the Escape handler.
- Swipe: pointer capture tracks `dragX`; while dragging the card drops its `spring` transition and gains `touch-none select-none`; the `swipeOffset` attachment writes the live `translate` (the sanctioned runtime escape hatch, same pattern as `internal/size-var.svelte.ts`), and release either dismisses past the threshold or springs back to zero because `.spring` transitions `translate`.
- One-way prop caveat: in managed mode the item writes its own `open` when it self-dismisses; the parent record is flipped synchronously through `onclose`, so a re-render cannot resurrect a closing toast. Declarative usage should use `bind:open`; plain one-way `open` will be re-asserted by the parent on the next render.
- Background tabs throttle intervals, so a countdown may land late after tab restore; the accounting is per-tick, so it never closes early.

## ToastTitle.svelte / ToastDescription.svelte

- `.card-title` / `.card-desc` carry the typographic recipe; `truncate` keeps a one-line headline from wrapping the card. Danger tone only re-colours the headline text — the card background stays `overlayed` because Fractalstyler's `[data-tone]` recipe paints a tinted background, which would fight the elevation surface.

## ToastAction.svelte / ToastClose.svelte

- Both reuse `internal/button-props.ts` so they obey the canonical `data-variant`/`data-size`/`data-shape` typing like every other button in the fleet; they consume the item context to request dismissal rather than owning state.

## ToastProgress.svelte

- Reuses the house progress recipe from `src/lib/components/progress/`: `relative wfull overflow-hidden bg-panel border-subtle h-xs` track plus an `hfull sized` indicator whose width is set through the `cssSize` attachment (`--size`), driven by the item's live `fraction` context value.

## Stacking

- The viewport uses `z-toast`; dialogs use `z-modal`, so toasts stay readable above open dialogs, and `.overlayed` provides the shadow rim. Multiple `Toast.Root` corners stack independently because every controller instance owns its queue.
