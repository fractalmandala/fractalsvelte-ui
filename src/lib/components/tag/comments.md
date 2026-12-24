# tag comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## TagRoot.svelte

- Bits UI ships no tag primitive, and `src/lib/components/chip-group/` already owns the
  toggle-a-selection-set job, so `Tag` is the display half of that coin: a `role="list"` row of
  labelled chips that can carry a remove affordance, without roving tabindex, overflow folding or
  group selection state.
- The root exists mainly to hand its visual axes down through context. Every item reads
  `variant`, `tone`, `size`, `shape` and `textSize` from here unless it overrides them, so a row of
  twenty chips is one styling decision rather than twenty.
- Appearance is entirely attribute driven: the `.tag` recipe in `components.css` supplies padding,
  weight and `white-space: nowrap`, and the global `[data-variant]`, `[data-tone]`, `[data-size]`,
  `[data-shape]` and `[data-text-size]` rules in `types.css` supply everything else. There is no
  colour logic in this family, which is also why a tone override simply replaces `data-variant`
  instead of competing with it.
- `disabled` sets `aria-disabled` plus `dim` and is read by the items; the row itself is never focusable,
  because it holds no behaviour of its own.

## TagItem.svelte

- The chip is a `<span role="listitem">`, never a button: a chip that is selectable or removable
  hosts real `button[type="button"]` elements inside it. That keeps the svelte-check rules happy
  (no click handler on a non-interactive role) and lets the remove control be reachable on its own.
- When `selectable` is on, the label becomes the toggle and carries `aria-pressed`; the visual
  selected state comes from `data-selected`, which the same `[data-variant]` blocks in `types.css`
  already style, so nothing here needs a selected colour.
- `role="listitem"` is only emitted inside a `Tag.Root`, using the `hasTagContext()` guard from the
  shared context triplet, so an orphan chip rendered on its own does not claim list membership.
- `onRemove` reports `value || label` so a caller can key a `$state` array off either field, and the
  remove button's accessible name defaults to `Remove {label}` rather than a bare "Remove".
- The leading glyph and `trailing` slot are `aria-hidden`, because the chip's text already names it;
  the icon is a decorative affordance and screen readers would otherwise read nothing useful from it.
- `.tag-remove` is the registry's own child class of `.tag` and only supplies size and the negative
  inline margin; the button's reset comes from `.bare`.

## TagGroup.svelte

- A `role="group"` region that names itself through its own visible heading (`aria-labelledby`) and
  falls back to `aria-label` when `heading` is off, so the label is announced exactly once either way.
- `orientation` switches between stacking the heading above the row and putting it beside the row; the
  heading is a `<span>` inside the group rather than a heading element, because a group's accessible
  name comes from the labelled element itself and a nested heading would add a second landmark.
- `count` is decorative meta and therefore sits in a `tabular-nums` span instead of the accessible name,
  so a screen reader reads "Topics" and not "Topics twelve".

## context.ts

- `createContext` + `FALLBACK_CONTEXT` + `useTagContext()` triplet, copied from
  `src/lib/components/chip-group/context.ts`. The fallback carries the documented defaults so an
  orphan `Tag.Item` still renders as a correctly sized neutral chip.
- Context values are getters rather than plain fields, so an item re-reads the row's axes when the
  caller changes `size` or `tone` at runtime.

## tag-tokens.ts

- The axes are narrowed per family instead of reusing the raw `tokens.ts` unions: a chip realistically
  spans `h-xs` through `h-xl` and `text-xs` through `text-lg`, and the link and status variants that
  exist for buttons (`link`, `info`, `success`, `warning`, `danger`) are dropped from `TAG_VARIANTS`
  because the tone axis already covers semantic colouring.
- The `defaultTag*` constants are the single source for both the prop defaults and the fallback
  context, so the two can never drift apart.
