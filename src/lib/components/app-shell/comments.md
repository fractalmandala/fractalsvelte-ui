# AppShell

Full-page application frame: banner row, rail row, main area, footer. Ported from the GPUI edition
`fractalsvelte-ui-gpui/src/lib/components/navigation/AppShell.svelte`.

## Why hand-rolled

Bits UI 2.23 ships no shell primitive (`ls node_modules/bits-ui/dist/bits/`), and the DOM
Fractalstyler build already owns the layout-shell recipe layer
(`.app-shell`, `.app-header`, `.app-main`, `.sidebar-left`, `.sidebar-right`, `.main-section`,
`.app-footer`). The library therefore contributes the *structure and semantics*, and every box,
inset, sticky offset and breakpoint stays in the stylesheet. No class name here is invented; each
one resolves in `fractalstyler/registry.json`.

## Anatomy

`Root` is the flex column. `Header`, `Body` and `Footer` are its direct children in document order.
`Body` is the rail row that hosts `Sidebar` (left), `Main` and `Sidebar side="right"`. Splitting
`Body` out of `Main` is what keeps the sticky rail maths intact: `.app-main` is the flex row whose
children `.sidebar-*` can stick against, and `.main-section` is only the growing centre.

## Landmarks and keyboard contract

`Header` renders `<header>` (banner), `Main` renders `<main>` (main), `Footer` renders `<footer>`
(contentinfo) and `Sidebar` renders `<aside>` (complementary) with a default `aria-label`, so a
shell gives a page four named landmarks with no consumer effort. There are no focusable parts of
its own: the shell is structural, so nothing here takes tab stops. `Root` listens for Escape on
itself, which fires whenever focus is inside the shell, and closes the rail through the bindable
`sidebarOpen` so a consumer's own toggle button stays in sync. `dismissable` opts out, and
`onKeyDown` runs after the shell's own handling on the same event.

## `sidebarOpen`, not `open`

The GPUI edition renders the left rail only while `sidebarOpen`. In the DOM the stylesheet already
answers that question per breakpoint (`.sidebar-left` is hidden under 1025px, becomes a fixed
overlay through `.app-shell.open`, `.sidebar-right` appears from 1281px), so `sidebarOpen` only
drives the `open` marker class and the `data-open` hook. `Sidebar.collapsible` is the escape hatch
for rails that should be gone at every width while closed; it uses the `.display-none` utility,
which is unlayered and so wins over the recipe's breakpoint rules.

## `fit` for contained shells

`.app-main` and `.sidebar-*` are specified against the viewport (`min-height: calc(100dvh -
var(--fit-height))`, `height: calc(100dvh - var(--fit-height))`). Inside a dashboard panel, a
preview stage or any bounded container that is wrong, so `Root.fit` publishes through context and
the parts neutralise the viewport maths with the unlayered utilities `.min0` (kills the `dvh`
minimum) and `.hfull` (rail height follows the container). `AppShell.Main` grows instead of adding
`solo` gutters, because a contained shell is already inset by its host.

## Header slots vs the `header` family

`AppShell.Header` is the shell's banner *slot*: it carries the recipe plus a couple of overrides.
`Header.Root` owns the full strip anatomy (`Leading` / `Title` / `Trailing`, surfaces, sizes). They
render the same element, so they must not be nested — a `<header>` inside a `<header>` is invalid
HTML. Use one or the other as the shell's first child; the `contained` demo shows `Header.Root`
playing that role.

## Gaps

- No `position: static` utility exists, so `Header.sticky={false}` cancels the recipe's sticky
  offset with `.relative` rather than a true `static`.
- There is no width prop for the rails: `.sidebar-left` / `.sidebar-right` read
  `--sidebar-width-left` / `--sidebar-width-right` and the vocabulary has no
  `width: var(--sidebar-width-*)`-compatible inset token, only `.wmin-*` minimums.
- No container-query helper: rail visibility is viewport-driven, so a shell in a narrow panel
  still uses the wide-viewport rules. Handled by `fit` plus explicit `collapsible` rails.
