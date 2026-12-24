# chip-group comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## ChipGroupRoot.svelte

- Bits UI ships no chip group, so this is a hand-rolled toggle set: a `role="group"` wrapper around labelled buttons. Behaviour follows the svelte-arcui chip-group port (single/multiple, `maxVisible` overflow with selected chips pinned in view) but the styling is pure Fractalstyler — the chips compose the `.tag` recipe plus the global `[data-variant]` / `[data-selected]` type axes in `types.css`, so there is no per-chip colour logic.
- Selection is a bindable `string[]` in both modes; single mode just replaces instead of appending, and pressing the active chip clears it.
- The group owns roving focus: one chip holds the tab stop (last focused, else the first selected visible chip, else the first visible). Arrow keys, Home and End move between `button[data-chip]:not([hidden])` elements plus the overflow chip; the group div itself is never a tab stop.
- The overflow chip is rendered by the Root after the children, uses the `ghost` variant, and shows `+N more` / `Show less`; collapsing re-pins the current selection so a selected chip never vanishes.
- Chip registration writes to the order list from an attachment, so registration and unregistration run inside `untrack` to avoid a read-write effect loop.

## ChipGroupChip.svelte

- A plain `button[type="button"]` with `aria-pressed` — the a11y-safe shape the gate expects; the visible selected state is driven by `data-selected`, which the global type axes already style, plus an inline `luCheck` affordance.
- The chip inherits `data-variant`, `data-size`, `data-shape` and `data-text-size` from the group context rather than taking its own visual props.
- Collapsed chips get the native `hidden` attribute (the `[hidden]` reset in the registry base layer hides them) and stay out of the roving-focus query.
- Disabled chips keep `disabled` false and use `aria-disabled` plus a JS guard, so keyboard focus is preserved.

## context.ts

- `createContext` + `FALLBACK_CONTEXT` + `useChipGroupContext()` triplet; the fallback makes chips render as inert unselected tags outside a `ChipGroup.Root`.
