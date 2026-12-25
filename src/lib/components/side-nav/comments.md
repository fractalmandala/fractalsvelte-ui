# side-nav comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Bits UI reality — why this family is hand-rolled

- Bits 2.23 ships no app-shell or sidebar primitive (`ls bits-ui/dist/bits/` has no side-nav), so
  `SideNav` is built on a plain `<nav>` element and owns its keyboard/ARIA contract directly. The
  GPUI reference (`fractalsvelte-ui-gpui/src/lib/components/navigation/SideNav.svelte`) drove the
  rail from an `items` array plus group strings; the DOM port follows the newer compound-parts house
  style (listbox, tree) instead so rich rows stay expressible with snippets. Grouping is a real
  part (`SideNav.Group`) rather than a string field.

## Keyboard contract

- Same roving-focus composite as top-nav, on the vertical axis: one tab stop
  (`tabindex="0"`) on the focused/active/first item, the rest `-1`. `ArrowDown`/`ArrowUp` move one
  item, `Home`/`End` jump to the ends, focus moves via `node.focus()` plus
  `node.scrollIntoView({ block: 'nearest' })` so the sticky rail never jumps the page. `ArrowLeft`
  and `ArrowRight` are deliberately unhandled: this is a flat rail, not a tree, and sideways keys
  collapsing the rail would fire accidentally on the most common mis-press.
- `SideNav.Root.collapsed` is bindable so a caller's own toggle button (or an app shell) drives the
  icon-rail mode; the rail itself never collapses on its own.
- Items are `<a href>` when `href` is set and `<button type="button">` when it is not; the current
  item carries `aria-current="page"`, falling back to the per-item `active` prop while
  `activeId` is empty.
- `roving={false}` gives every item a natural tab stop for consumers who prefer tab-through.

## SideNavRoot.svelte

- Items register `{ value, label, disabled, node }` through context; disabled entries are filtered
  into a separate `usable` list so arrows skip them. Re-registering an existing `value` replaces the
  entry in place, so reactive label/disabled changes never reorder the registry.
- The root omits `onkeydown` from the attribute base and exposes `onKeydown`, called before the
  roving handling; `preventDefault()` there suppresses the built-in arrow behaviour.
- The item column is `grow min0 scroll-y scroll-thin`, so a long rail scrolls internally when the
  caller sizes the nav (mirrors `.sidebar-left` shell behaviour without depending on it).
- `header` and `footer` slots live outside the scroll column; the footer sits behind a `.bt-sub` rule.

## SideNavItem.svelte

- Attribute base is `Omit<HTMLAnchorAttributes & HTMLButtonAttributes, …>` like `ButtonRoot.svelte`;
  `href`, `value`, `disabled`, `onclick`, `tabindex`, `role`, `aria-current` and `title` are re-declared
  because they collide with the global attribute types or are owned by the component.
- Collapsed mode drops label, badge and trailing text visually but keeps an `.sr-only` copy and a
  native `title`, so the icon rail stays announced on screen readers and hoverable on desktop.
- Current item styling is a `.bg-panel .text-theme` fill — the DOM equivalent of the GPUI reference's
  ghost-to-secondary variant swap. `state-hover` is skipped while the item is inert.
- Registration runs through `untrack`: `register` reads and writes the entry list, so an untracked call keeps the item's `$effect` from depending on state its own body mutates. Without it the effect self-invalidates into `effect_update_depth_exceeded` and the whole bar renders blank in the browser while prerender still emits healthy HTML.

## SideNavGroup.svelte

- `role="group"` with `aria-labelledby` pointing at the built-in heading when it renders, falling
  back to `aria-label` while collapsed (the heading is visually hidden then, so the name must stay).
- The GPUI reference derived groups from an `item.group` string; here the caller nests groups
  explicitly, which keeps registration order and keyboard traversal identical to DOM order.

## SideNavGroupHeading.svelte

- Escape hatch for customising the group name: renders a `.nav-header` paragraph and disappears
  entirely while collapsed. Prefer `SideNav.Group label` when only text is needed.

## SideNavSeparator.svelte

- `role="presentation"` plus `aria-hidden="true"`: the rail's accessibility tree should stay links
  and groups only. `.bt-sub` draws the rule; `spacing` maps to the existing `mx-*` rungs.

## context.ts

- `createContext` getters throw without a provider, so the accessor ships a `has()` guard plus a
  static fallback: an orphan `SideNav.Item` still renders as a plain tabbable link with its own
  `active` prop deciding `aria-current`.
