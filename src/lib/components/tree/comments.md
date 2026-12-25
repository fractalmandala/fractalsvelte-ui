# tree comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## TreeRoot.svelte

- Bits UI 2.23 ships no tree primitive, so the family is hand-rolled against the WAI-ARIA tree view
  pattern: one `role="tree"` container, nested `role="treeitem"` rows and a `role="group"` per open
  branch. Nothing here depends on a headless provider, and no `style` attribute is used anywhere.
- Nodes register themselves through context. Because a collapsed branch does not render its children
  at all, the registry holds exactly the *visible* rows, which is what arrow navigation walks.
- Re-mounting (opening a branch again) would append a node at the end of the registry, so `register()`
  inserts by document position using `compareDocumentPosition(...)` and `DOCUMENT_POSITION_PRECEDING`
  instead of relying on mount order.
- Roving tabindex: exactly one row carries `tabindex="0"` (`isFocused()`), the rest are `-1`. The
  roving slot starts on the selected node, then falls back to the first visible node, so tabbing into
  the tree always lands somewhere meaningful.
- Keyboard map: ArrowDown / ArrowUp walk visible rows, ArrowRight expands a closed branch or jumps to
  its first child, ArrowLeft collapses an open branch or jumps to the parent, Home / End jump to the
  first / last visible row, Enter selects, Space toggles a branch (and selects a leaf), `*` collapses
  every sibling branch at the focused node's level, Ctrl or Cmd+A selects all visible rows in
  multi-select mode, printable characters run a wrapped typeahead, and Tab is left alone so focus can
  leave the tree.
- Shift+Arrow and Shift+click extend the selection across the visible rows between `anchorValue` and
  the target; the anchor is set by the last explicit activation, not by hovering.
- `selectOnFocus` defaults to false here (unlike `Listbox.Root`), matching the tree view convention
  where browsing a hierarchy should not destroy the previous selection.
- Collapsing a branch that contains the focused row moves focus back to that branch, so focus is never
  left on a node that is no longer in the DOM.
- The container itself is not focusable; key handling is attached to the tree and relies on events
  bubbling from the rows.
- Selection announcements go through a polite `role="status"` live region, including level, expanded
  and collapsed transitions, because `aria-expanded` alone is not always verbalised in browse mode.
- `name` renders one hidden input per selected node, mirroring `Listbox.Root`.

## TreeItem.svelte

- The treeitem element is a column box holding the visual row and, when open, the `role="group"`
  wrapper. Keeping the group inside the treeitem is what makes the subtree structurally correct for
  assistive tech; `aria-level` is emitted as well so flat readers still know the depth.
- `aria-expanded` is only present on branches: passing children through the `children` snippet is what
  makes a node a branch, so a leaf never claims to be expandable.
- The default browser outline is suppressed on the treeitem (`focus-none`) and replaced by state-driven
  `bg-panel` on the inner row, because the container surrounds its whole subtree and would otherwise
  ring every descendant.
- The twisty is a presentational span, not a button: a second tab stop inside a treeitem would break
  roving focus. Expansion stays reachable through `aria-expanded`, the arrow keys and Space.
- Row clicks go through `focusValue` + `commit`, with `expandOnClick` deciding whether the same click
  also toggles the branch (the twisty click stops propagation so it only expands).
- `defaultExpanded` seeds the root's `expanded` array the first time the row mounts, which keeps
  authored trees readable in markup without forcing the caller to mirror the id list.
- Indentation is `tree.indentClass()` on the group element, so one Fractalstyler `pl-*` utility per
  level accumulates the depth; no width or padding is computed at runtime.
- Registration runs through `untrack`: `register` reads and writes the entry list, so an untracked call keeps the item's `$effect` from depending on state its own body mutates. Without it the effect self-invalidates into `effect_update_depth_exceeded` and the whole bar renders blank in the browser while prerender still emits healthy HTML.

## TreeEmpty.svelte

- Presentational fallback row for the "no nodes" case. It is `role="presentation"` because a tree may
  only own `treeitem` and `group` children, so the message must stay out of the accessibility tree.

## index.ts

- Only three parts are exported. Nesting is expressed by passing `Tree.Item` children to another
  `Tree.Item`, so there is no `Tree.Branch` or `Tree.Group` part to document, and a recursive snippet
  in the caller renders arbitrarily deep data with one declaration.

## context.ts

- Two contexts: the tree root (registry, selection, expansion, roving focus) and the nearest ancestor
  item (value, level, ancestors) which lets a nested row compute `aria-level` and its parent id.
- Both have `has()` guards and static fallbacks, so an orphan `Tree.Item` renders as an inert,
  unselectable row instead of throwing during SSR or in a story that forgot the root.

## tree-tokens.ts

- `TREE_INDENTS` is the family-local union of the existing `pl-*` spacing rungs; there is no depth
  utility in Fractalstyler to invent, so the axis is expressed as real utility classes.
