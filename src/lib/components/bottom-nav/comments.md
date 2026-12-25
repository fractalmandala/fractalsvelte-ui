# bottom-nav comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Bits UI reality — why this family is hand-rolled

- Bits 2.23 has no bottom-bar/app-shell primitive; its closest parts are `tabs` and
  `navigation-menu`, both wrapped by sibling families already. A bottom tab bar in a real app is
  route navigation (each item is a destination), not in-panel tab switching, so the ARIA navigation
  pattern with `aria-current="page"` is correct and `role="tablist"` (which implies controlled panel
  show/hide and `aria-controls`) is not. The family is therefore a plain `<nav>` + roving focus
  composite, matching top-nav and side-nav. Consumers who genuinely want tab semantics should use
  the `tabs` family.

## Keyboard contract

- One tab stop across the bar (the focused/active/first enabled item), the rest `tabindex="-1"`.
  `ArrowRight`/`ArrowDown` move one item forward, `ArrowLeft`/`ArrowUp` one back, `Home`/`End` jump
  to the ends; focus moves with `node.focus()` plus `node.scrollIntoView({ block: 'nearest' })`.
  `Tab`/`Escape` are unhandled so users can leave the bar. `roving={false}` restores natural
  per-item tab stops.
- Items are `<a href>` when `href` is set, otherwise `<button type="button">`; Enter/Space activate
  natively. The current item gets `aria-current="page"`; while `activeId` is empty, the per-item
  `active` prop decides instead.
- The bar does not pin itself to the viewport — same contract as the GPUI reference: place
  `BottomNav.Root` at the bottom of your layout (e.g. an app shell footer).

## BottomNavRoot.svelte

- Same ordered registration registry as top-nav: `{ value, label, disabled, node }` per item,
  disabled entries filtered into `usable` so arrows skip them; re-registering a value replaces the
  entry in place.
- The bar is a fragment-free single `<nav>`; the inner row carries the distribution class from
  `BOTTOM_NAV_DISTRIBUTION_CLASS` (`xaround` / `xcenter` / `xleft`, there is no
  `justify-between`-style token beyond `.xbetween`).
- `bg-surface bt-sub` frame the bar so it reads as elevated chrome regardless of where the caller
  places it; the GPUI reference's inline `justify-content` style is re-expressed as the `xaround`
  registry class.
- `onkeydown` is omitted from the attribute base in favour of `onKeydown`, called before the roving
  handling so callers can suppress it with `preventDefault()`.

## BottomNavItem.svelte

- Attribute base `Omit<HTMLAnchorAttributes & HTMLButtonAttributes, …>` like `ButtonRoot.svelte`;
  `href`, `value`, `disabled`, `onclick`, `tabindex`, `role`, `aria-current` collide with the global
  attribute types and are owned by the component instead.
- Layout is icon-over-caption (`box xcenter ycenter`), the mobile tab bar convention; the GPUI
  reference's inline padding/border-radius/palette styles become `px-md py-xs mincurved` plus
  semantic text tokens.
- `badgeTone` per item overrides the bar-level `badgeTone` default through context
  (`BOTTOM_NAV_BADGE_TONE_CLASS`: `bg-panel text-secondary` vs `bg-danger text-white`, no raw
  colours). The badge is read as trailing link text on purpose ("3 Messages").
- The icon slot is `aria-hidden="true"` — the caption carries the accessible name.
- Registration runs through `untrack`: `register` reads and writes the entry list, so an untracked call keeps the item's `$effect` from depending on state its own body mutates. Without it the effect self-invalidates into `effect_update_depth_exceeded` and the whole bar renders blank in the browser while prerender still emits healthy HTML.

## context.ts

- `createContext` getters throw without a provider, so the accessor ships a `has()` guard plus a
  static fallback: an orphan `BottomNav.Item` outside any root still renders as a plain tabbable
  link with its own `active` prop deciding `aria-current`.
