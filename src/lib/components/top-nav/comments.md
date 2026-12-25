# top-nav comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Bits UI reality — why this family is hand-rolled

- Bits 2.23 ships `navigation-menu`, and this repo already wraps it in the `navigation-menu`
  family. That primitive models a disclosure menu: triggers open floating panels whose content is
  not a destination. A top nav bar is a flat row of page links, so binding it to Bits would mean
  fighting the wrong interaction model. `TopNav` is therefore built on a plain `<nav>` element and
  owns its keyboard/ARIA contract directly. Flyout menus inside a header stay composable: callers
  nest the existing `NavigationMenu` or `DropdownMenu` families inside `TopNav.Link` children.
- Bits `tabs` was also considered for the bar; rejected because tabs switch in-page panels with
  `role="tablist"` while top-nav entries navigate between pages (`<a href>` + `aria-current="page"`),
  which is the ARIA navigation pattern, not the tabs pattern.

## Keyboard contract

- The bar is a roving-focus composite: exactly one link is in the tab order (`tabindex="0"`), the
  rest carry `tabindex="-1"`. The tab stop is the focused link, falling back to `activeId`, then to
  the first enabled link. `ArrowRight`/`ArrowDown` move one link forward, `ArrowLeft`/`ArrowUp` one
  back (both axes are accepted because the bar wraps on narrow viewports), `Home`/`End` jump to the
  first/last enabled link, and focus is moved with `node.focus()` plus
  `node.scrollIntoView({ block: 'nearest' })`. `Tab` and `Escape` are deliberately unhandled so
  focus can leave the bar.
- `roving={false}` restores the conventional "every link is a tab stop" behaviour for consumers who
  prefer plain tab-through navigation; arrow keys then do nothing.
- Activation model: links are real `<a href>` anchors when `href` is set (native Enter activation,
  native routing), and `<button type="button">` when it is not, so an unstyled div with an onclick
  never appears. Clicking also writes `activeId` (and fires `onActiveChange`) unless the user's
  `onclick` called `preventDefault()`, which lets routers fully own navigation.
- The current link carries `aria-current="page"`; when `TopNav.Root.activeId` is empty a link's own
  `active` prop is used instead, mirroring the GPUI reference's fallback.

## TopNavRoot.svelte

- Links register `{ value, label, disabled, node }` in document order through context; the roving
  registry filters disabled entries out of a separate `usable` list so arrow keys can never land on
  a disabled link. Re-registering an existing `value` replaces the entry, so label/disabled updates
  propagate without reordering.
- `brand` and `actions` slots sit outside the link row, `actions` using `.push-inline` (there is no
  `.ml-auto` in Fractalstyler).
- The `onkeydown` listener is mounted before `{...restProps}` in the markup is impossible to compose
  with a spread handler, so the prop bag omits `onkeydown` and exposes `onKeydown` instead, which is
  called first; `preventDefault()` in it suppresses the roving handling.
- Root `disabled` dims the bar (`.dim .pointer-none`), forces `tabindex="-1"` on every link and
  blocks activation.

## TopNavLink.svelte

- The prop base is `Omit<HTMLAnchorAttributes & HTMLButtonAttributes, …>` exactly like
  `ButtonRoot.svelte`, with `href`, `value`, `disabled`, `onclick`, `tabindex`, `role` and
  `aria-current` re-declared as owned props because they collide with the global attribute types.
- `state-hover` is only applied to the pill and plain variants; the underline variant is meant to
  sit flush on a header rule where a hover fill would fight the underline cue.
- The `badge` pill is presentational; screen readers hear it as trailing text of the link name,
  which is the desired announcement (`2 Inbox`), so no `aria-hidden` is applied.
- `leading` is `aria-hidden="true"`: decorative icon next to a text label.
- `truncate` plus `grow min0` on the label keeps long items from breaking the bar's single row.
- Registration runs through `untrack`: `register` reads and writes the entry list, so an untracked call keeps the item's `$effect` from depending on state its own body mutates. Without it the effect self-invalidates into `effect_update_depth_exceeded` and the whole bar renders blank in the browser while prerender still emits healthy HTML.

## top-nav-tokens.ts

- `TOP_NAV_CURRENT_CLASS` maps each variant onto registry classes: underline uses
  `.underline-always` (accent-coloured, offset underline), pill uses `.bg-panel`, plain uses
  `.text-theme .weight-600`.

## context.ts

- `createContext` getters throw without a provider, so the accessor ships a `has()` guard plus a
  static fallback: an orphan `TopNav.Link` outside any root still renders as a plain tabbable link
  with its own `active` prop deciding `aria-current`.
