# Header

Lean application header strip: one row with a leading group, a flexible title and a trailing action
group. Ported from the GPUI edition `fractalsvelte-ui-gpui/src/lib/components/navigation/Header.svelte`.

## Why hand-rolled

Bits UI 2.23 ships no header/top-nav primitive, and the `navigation-menu` namespace it does ship is
a link disclosure pattern, not a page banner. So the strip is standard landmarks plus the Fractalstyler
layout-shell recipe: `.app-header` already carries the row direction, cross-axis centring, the
space-between distribution, the sticky offset, the `--z-sticky` layer, the `--header-height` box and
the `--app-inline` gutters, and every one of those is a stylesheet concern rather than a component one.
Utilities layered on top (all unlayered, so they win over the recipe) are how the props change it.

## Anatomy as parts, not snippets

The GPUI edition took `brand` / `center` / `actions` snippets. Here they are real parts
(`Header.Leading`, `Header.Title`, `Header.Trailing`) so each zone has its own `gap`, `align`,
`wrap`, `textSize` and `class`, and so a page can drop a zone out without passing `undefined`.
`Header.Root` also accepts free `children`, which is what you want for a two-row masthead.
Because there is no `order` utility in the vocabulary, zone position comes from source order:
`Leading` first, `Title` grows, `Trailing` takes `.push-left` (`margin-left: auto`) so it hugs the far
edge even when the title is absent.

## Semantics

`Header.Root` renders `<header>`, which is the banner landmark whenever it is not nested inside an
article/section/aside/main/nav — the same element a page outline relies on. `Header.Title` renders a
real heading through `svelte:element` with a `level` prop (default `h2`), because a page strip is
normally a level-2 context under the page's own `h1`; the truncate default keeps long titles from
shoving the actions off-screen and is paired with `min0` so the flex item can actually shrink.
Nothing in the family is interactive, so no roles, tab stops or key handling are introduced.

## `sticky={false}`

There is no `position: static` utility, so un-sticking swaps the recipe's sticky for `.relative`.
The visual result is identical for a strip at the top of a page — it scrolls away — and the element
stays a positioning context for anything pinned inside it, which `static` would not be. Recorded as
a gap.

## Relationship to `AppShell.Header`

`AppShell.Header` is the shell's banner slot and renders the same element, so the two must not be
nested (`<header>` inside `<header>` is invalid HTML). Pick one: `Header.Root` for a standalone strip
with zone parts, `AppShell.Header` inside an `AppShell.Root` that wants the shell's shared
`clamped`/`fit` state.

## Gaps

- No `position: static` utility; `.relative` stands in for it.
- No responsive prop surface: hiding the leading group under a breakpoint needs a `md-hide` /
  `lg-hide` class passed through `class`, because the vocabulary has no per-breakpoint props.
- No `order` utility, so zone order is document order.
