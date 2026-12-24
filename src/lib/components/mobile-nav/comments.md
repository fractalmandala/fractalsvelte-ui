# mobile-nav comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Bits UI reality — why this family wraps Dialog

- Bits 2.23 has no mobile-navigation or bottom-sheet primitive. A hamburger nav on a phone is a
  modal disclosure, not a bar of page links: it traps focus, closes on Escape and returns focus to
  the trigger. Those are exactly the guarantees the Bits `Dialog` root/trigger/content stack
  provides, and the sibling `dialog`/`drawer` families already wrap the same parts, so `MobileNav`
  composes `BitsDialog.Root/Trigger/Portal/Overlay/Content` instead of hand-rolling a trap. Unlike
  top-nav, side-nav and bottom-nav, this family is a disclosure and therefore has no roving-focus
  composite — keyboard behavior is the dialog's own.
- The navigation contract lives one level inside the disclosure: `MobileNavPanel` renders a
  `<nav aria-label>` around the children, and `MobileNav.Link` marks the current entry with
  `aria-current="page"`. Tab moves through the sheet in natural order; no item-level `tabindex`
  juggling.
- `bind:open` uses Bits' two-function binding form (get/set), the same pattern `DrawerRoot.svelte`
  uses, because the root owns two write paths (the Bits trigger and our own controller/close
  button) that both have to reach `onOpenChange`.

## Keyboard contract

- Opening: `MobileNav.Trigger` is a real `<button>`; Bits opens on Enter/Space and moves focus into
  the content. While open Escape closes (unless `dismissible={false}`), focus is trapped inside the
  sheet, and focus returns to the trigger on close — all owned by Bits, not reimplemented here.
- Inside the sheet links are ordinary `<a href>` (with `href`) or `<button type="button">` entries
  in DOM order. The built-in close button carries `aria-label` from `closeLabel`.
- The current link gets `aria-current="page"`; while `activeId` is empty the per-link `current`
  prop decides instead. `mobile-nav` shares this breadcrumb-style current-page contract with the
  other families rather than the tablist model.
- `disabled` links render `aria-disabled="true"` and skip activation; `closeOnClick={false}` keeps
  the sheet open after a tap for multi-step menus.

## MobileNavRoot.svelte

- `MobileNavRootProps` extends `Omit<BitsDialogRootProps, 'open' | 'children'>` so `open` can be
  re-declared `$bindable` and `children` keeps our own snippet type; Bits' `allowOutsideClick` and
  modal defaults pass through untouched.
- The optional `controller` (a `PopupControllerHandle`, i.e. `createMobileNavController()`)
  overrides the local `open` state entirely: reads go through `controller.openState` and every
  write goes through `controller.syncOpen`, so an imperative `controller.open()` awaiting a
  promise settles when the sheet closes. `onDestroy` calls `controller.handleUnmount()` to settle
  a pending promise if the tree goes away while open.
- Context exposes `isOpen / close / isActive / activate` only; the panel does not need to know
  whether the open state is local or controller-backed.

## MobileNavTrigger.svelte

- Wraps `BitsDialog.Trigger`, so Bits already sets `aria-expanded`, `aria-controls` and the
  `data-state` attribute — adding our own would conflict. `aria-label` falls back to `label`
  ('Open navigation') only when the trigger renders the bare hamburger icon, because custom
  `children` already give the button its accessible name.
- Visual props go through `buildButtonClasses` / `buildButtonAttrs` like the button family;
  `class` is destructured so a caller's classes compose into the recipe instead of replacing it,
  and `iconOnly` defaults true since this is almost always a lone menu glyph.

## MobileNavPanel.svelte

- Portalled inside `BitsDialog.Portal`; the overlay is `bg-scrim backdrop-blur` behind
  `z-modal` and can be switched off with `overlay={false}` for a non-modal bottom menu.
- Edge anchoring is the `.dialog.sheet.at-*` recipe (`at-left / at-right / at-top / at-bottom`)
  from the registry; there is no `.layer-*` z ladder in Fractalstyler, so `z-modal` is used
  directly. The slide-in vector is a runtime percentage, so `--enter-x` / `--enter-y` come from
  `cssVars()` (`MOBILE_NAV_ENTRY_OFFSET`) rather than inline styles; `--enter-scale: 1` keeps the
  spring from scaling the sheet.
- `width` (via `resolveWidthClass`) sizes the start/end rails and `height` sizes the top/bottom
  bars; the unused axis is dropped deliberately so each side reads correctly.
- The inner `<nav>` gets the same accessible name as the dialog (`ariaLabel || title ||
  'Navigation'`) and owns the scrolling axis on the rails (`scroll-y scroll-thin`).
- `dismissible={false}` is enforced *before* the caller's `onEscapeKeydown` /
  `onInteractOutside` hooks return, via `event.preventDefault()`, and reports the attempt through
  `onDismissAttempt('escape' | 'outside')` — same guard semantics as `Drawer.Content`.

## MobileNavLink.svelte

- Attribute base `Omit<HTMLAnchorAttributes & HTMLButtonAttributes, …>` like the other nav
  families; `href`, `value`, `disabled`, `onclick`, `type`, `role`, `aria-current` and `class` are
  owned by the component, not passed through.
- `onclick` runs first and a `preventDefault()` on the event skips both activation and closing, so
  callers can intercept navigation without remounting the link.
- Badge renders as trailing text (`tabular-nums`, `bg-panel text-secondary`); no raw colour values.

## context.ts

- `createContext` getters throw without a provider, so the accessor ships a `has()` guard plus a
  static fallback: an orphan `MobileNav.Link` outside any root renders as a plain link whose own
  `current` prop decides `aria-current`, and `closeOnClick` is a no-op.

## index.ts

- `createMobileNavController` is a named re-export of the shared `createPopupController` (the
  drawer family re-exports its own alias the same way); it exists so callers do not import from
  `internal/`.
