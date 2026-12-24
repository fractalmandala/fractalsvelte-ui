# stepper comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## StepperRoot.svelte

- Bits UI 2.23 has no stepper primitive, and `svelte-arcui`'s `Stepper` is a single monolithic component
  driven by a `steps` array plus a CSS module, so the family is hand-rolled as a compound component and
  the seed is used only for the state vocabulary (`complete` / `current` / `incomplete` / `error`).
- The container is an `ol` with an explicit `role="list"`. Safari drops list semantics once
  `list-style-type: none` is applied — which the base reset does globally — so the role is restated. Each
  `li` then carries `role="listitem"` explicitly rather than a `tablist`/`tab` pair; see the note on
  `StepperStep.svelte` for why the wizard is deliberately *not* modelled as tabs.
- Steps register a `{ id, label, disabled, node }` entry in document order. The root owns navigation
  (`go`, `stepBy`, `jump`) because it is the only place that knows both the bound `value` and the full
  registry, and it focuses the *trigger node* reported by the entry, so arrow keys move focus as well as
  state.
- `go()` clamps through the linear gate (`position > value + 1` is refused) before anything else, so a
  linear wizard cannot be entered from the keyboard, a click or a bound prop write.
- `stepBy()` walks the `usable` list (disabled entries filtered) but writes the index from the *full*
  registry, so a disabled step in the middle is skipped without ever becoming the bound value.
- Keyboard handling is attached to the root and relies on bubbling from the triggers. Along-axis
  orientation maps ArrowRight / ArrowLeft, cross-axis maps ArrowDown / ArrowUp, plus Home / End. `Tab` is
  left completely unhandled so focus can leave the widget, and a caller-supplied `onkeydown` runs first
  and can cancel a key with `preventDefault()`.
- `focus()` is called bare and `scrollIntoView({ block: 'nearest' })` separately. `focus({ block: … })`
  is not part of the DOM signature and silently does nothing, which is one of the library's known failure
  modes.
- Navigation is announced through a sibling `role="status"` polite live region carrying
  "Step N of M: label", because `aria-current` alone is not verbalised in every reader's browse mode. It
  is a sibling of the `ol`, not a child, so it never becomes a list item.
- The root is not focusable and owns no `tabindex`; the roving stop lives entirely on the triggers.
- The key handler is typed `KeyboardEvent & { currentTarget: EventTarget & HTMLOListElement }`, not a bare
  `KeyboardEvent`. It is bound to an `ol`, so that is the intersection `onkeydown` expects on the element,
  and it is also the exact parameter type of the public `onkeydown` prop
  (`HTMLAttributes<HTMLOListElement>['onkeydown']`). With the bare type, forwarding the event to a caller's
  handler fails to typecheck; widening the prop instead would let a caller receive a `currentTarget` the
  markup never guarantees.
- The root carries no `aria-disabled` and no `aria-orientation`, and neither does `Stepper.Step`. Both were
  measured as `a11y_role_supports_aria_props` findings on the `role="list"` element and are deliberately
  absent rather than silenced (`svelte-ignore` is banned here). Verified against the compiler's own ARIA
  table: `list` rejects both attributes, and `group` — the only non-interactive role that would take
  `aria-disabled` — still rejects `aria-orientation`, so switching the role would fix one warning and keep
  the other while costing the ordered-list semantics that make readers announce "item 2 of 4". The state is
  instead published where the roles do accept it: every trigger sets `aria-disabled` (role `button` supports
  it, and `blocked` folds in the root's `disabled` through the item context, so a frozen wizard dims and
  reports all four triggers), the active `li` sets `aria-current="step"`, and the sibling `role="status"`
  region announces "Step N of M: label" on every move. The axis is a property of the key mapping
  (`ArrowRight`/`ArrowLeft` along, `ArrowDown`/`ArrowUp` across) rather than of `aria-orientation`, which
  only informs composite roles the family intentionally does not claim.
- `StepperRootProps` keeps `aria-disabled` in its `Omit` list so a caller cannot reintroduce the invalid
  attribute from outside.

## StepperStep.svelte

- `aria-current="step"` is set on the `li` per the family brief. Because `aria-current` is a global ARIA
  attribute, a reader still announces the current step when the focus lands inside the item.
- The steps container is a `list`, so its children must be `listitem`s and a literal `role="tabpanel"`
  on `Stepper.Content` would be an orphan panel with no owning `tab`. The wizard semantics are therefore
  expressed as list + `aria-current="step"` + a labelled `role="group"` panel that is `hidden` when
  inactive, which is the documented pattern for step flows that are not tab pickers. This is the one
  deliberate deviation from the brief's "`role="tabpanel"`-style wiring", and `aria-controls` was dropped
  for the same reason: it would dangle whenever a step is authored without a `Content` panel.
- Horizontal steps are `row wrap ycenter` with `grow wmin-xs`. The trigger's connector is a `grow` sibling
  inside that row, and `Content` is `wfull`, so the panel wraps onto its own line beneath the step — the
  same wrap trick the timeline uses, with no CSS.
- The vertical connector rule is rendered by the step itself (`position > 0`), as a `wfull bt-sub` span
  above the row. A horizontal connector cannot live here because it belongs *after* the trigger, which is
  why it is owned by `Stepper.Trigger.svelte` instead.
- `locked` (linear gating past the next step) is published through context so triggers and indicators can
  dim consistently without recomputing the gate in three places.
- Status is derived, never authored: `error` wins, then `current`, then `completed || past` for complete,
  otherwise incomplete. `completed` exists as a prop because optional steps get skipped.
- The accessible name defaults to `Step N`, so an unnamed step still produces a meaningful announcement
  and a usable `aria-label` on an icon-only trigger.

## StepperTrigger.svelte

- A real `button[type="button"]`, not a clickable `div`: it gets Space / Enter activation, disabled
  semantics and the correct reader role for free.
- Roving tabindex: exactly one trigger holds `tabindex="0"` (`stepper.tabStop() === index`), the rest are
  `-1`. The stop is pinned to the active step and falls back to the first usable one, so tabbing into a
  wizard always lands where the user left it.
- `aria-disabled` rather than `disabled`, and `pointer-none dim` rather than `pointer-events: none`
  alone: a locked step must stay reachable so a reader can ask why it is not selectable. The gate itself
  lives in the click handler, which also honours a caller's `preventDefault()`.
- The node is pushed into the item context through an `$effect` and cleared on teardown, which is how the
  root can focus a trigger it does not own.
- The trailing connector is a `grow min0 bt-sub` span rendered *after* the button, i.e. still inside the
  `li`, and suppressed for the last step by the same `index < total - 1` test the timeline uses.
- `focus-ring` replaces the default outline, and `bare` strips the button's own background so the step
  reads as a label with an indicator, not as a second button inside a card.

## StepperIndicator.svelte

- Presentational `aria-hidden` span: the button already names the step, and a bead announcing "3" would
  make readers say the ordinal twice.
- Glyph choice is status-driven — `luTriangleAlert` for error, `luCheck` for complete, the ordinal
  otherwise — via the shared `Icon` renderer, so no inline SVG exists anywhere in the family.
- `data-tone` is applied to the bead only. Fractalstyler's unscoped `[data-tone="…"]` rule paints
  background, border and ink, which on the `li` would tint the whole step.
- The current bead takes `bg-theme text-inverse border-strong glow`; incomplete takes `bg-surface
  text-muted border-strong` so the two states differ in weight and fill, not only in hue.

## StepperContent.svelte

- `role="group"` + `aria-labelledby` pointing at its own trigger: the panel is associated to its step in
  both directions (the trigger is the group's name, the group is the trigger's expanded context) without
  claiming a tab relationship the markup does not have. See `StepperStep.svelte`.
- Inactive panels stay mounted and `hidden` by default (`keepMounted`), because a wizard that destroys its
  panels on navigation loses form state. The base reset already forces `[hidden] { display: none }` with
  `!important`, so no display class is needed alongside it.
- `surface="vacant"` and `pad="pad-none"` by default: the panel's job is ARIA wiring and mount policy, and
  a wizard body should inherit the card it lives in. Both knobs exist for standalone use.

## index.ts

- Five parts, no `Stepper.Description` or `Stepper.Separator`: hint copy belongs to the caller's markup and
  connectors are an orientation concern owned by the root and the trigger.

## context.ts

- Two contexts, both `has()`-guarded with static fallbacks. An orphan `Stepper.Step` renders as an inert
  incomplete item and an orphan `Stepper.Trigger` renders as a plain button that does nothing, so neither
  can throw during SSR.
- The item context exposes `setTriggerNode` rather than a bindable ref, because the root must be able to
  focus nodes it never rendered.
- `StepperEntry.node` is a getter, not a snapshot: the trigger's `ref` can change identity across
  hot reloads and conditional rendering, and a captured element would leak the old node.

## stepper-tokens.ts

- `STEPPER_INDICATOR_CLASSES` and `STEPPER_INDICATOR_TONES` are the single source of truth for the four
  statuses, both keyed by `StepperStatus`, so a new status cannot be added to the ink map and forgotten in
  the tone map.
- `stepperStatusOf()` encodes the precedence (error > current > complete > incomplete) in one pure
  function shared by the step, the trigger and the indicator.
- Sizes come from the existing `h-*` ladder plus `square`, and the `dense` variant only swaps the rung
  (`h-sm` instead of `h-bs`); there is no stepper-specific geometry to invent.
