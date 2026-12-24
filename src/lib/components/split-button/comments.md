# Split Button

A primary action button fused with a disclosure affordance that opens a menu. The popup is the shared Bits UI dropdown-menu wiring from `src/lib/internal/menu/` (via the `Menu` family), never re-derived; the visual axes come from `src/lib/internal/button-props.ts`, so a split button reads identical to a sibling `Button.Root`.

## SplitButtonRoot.svelte

- Publishes the visual prop bag (variant, size, shape, tone, pad, gap, textSize, textColor, disabled) through context so both halves inherit one configuration; per-half props override individually.
- The group wrapper is a `role="group"` div carrying the `.split-button` recipe (inline-flex, stretch) plus `overflow-hidden` and the shared shape class, so the fused outline rounds once while the halves keep their own `data-shape` rungs.
- `open` is bindable and mirrors the Bits dropdown-menu state.

## SplitButtonAction.svelte

- A native `<button>` styled entirely through `buildButtonClasses` / `buildButtonAttrs`; the pending lifecycle reuses `createPendingAction`, so a Promise-returning `onclick` locks the action without stealing keyboard focus (`aria-disabled` + `data-pending` instead of the native `disabled` attribute while pending).
- Group-level `disabled` wins unless the half sets its own.

## SplitButtonTrigger.svelte

- Delegates to `Menu.Trigger` (Bits `DropdownMenu.Trigger`), which owns `aria-haspopup`, `aria-expanded` and focus return; this part only merges the context visual bag and supplies the default `luChevronDown` icon with an `aria-label`.
- `iconOnly` defaults to true so the disclosure half renders as a square grip-sized chunk of the fused group.

## Portal / Content / Group / GroupHeading / Item / Separator

- Re-exported verbatim from the `Menu` family (which wraps the shared `internal/menu/` primitives) so split-button menus, dropdown menus and context menus stay pixel-identical; `align="end"` on `SplitButton.Content` is the usual anchoring for a right-side disclosure.
