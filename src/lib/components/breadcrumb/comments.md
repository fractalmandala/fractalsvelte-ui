# breadcrumb comments

Documentation prose that is forbidden inside the source files. Each entry names the file and the
member it describes.

## BreadcrumbRoot.svelte

- Registration and ordering. The root owns two pieces of plain state: `order`, an array of crumb
  ids in the sequence they mounted, and `entries`, a `Map` from id to `{ id, label(), node() }`.
  `register(entry)` inserts into both and returns a teardown, which is the only contract an item has
  with its parent. Mount order is the DOM order of the `<ol>` because the items are literal children
  of the trail, so no positional index or `querySelectorAll` pass is needed; a remounted crumb
  re-registers under the same `$props.id()` and lands back at the same index, which keeps `key`
  identity stable across parent re-renders.
- Registration is post-mount, so the prerendered HTML is not the final trail. `src/routes/+layout.ts`
  sets `prerender = true`, and effects do not run during SSR, so the static markup a crawler gets has
  `data-ordinal="-1"` on every crumb, separators hidden and no `aria-current` anywhere; the first
  client tick registers the crumbs and the deriveds repaint the trail correctly. Anything that must be
  right without JavaScript has to come from props rather than the registry: pass `current` explicitly
  and leave `maxItems` alone.
- Why a `Map` and an array instead of one structure. The array is the ordering authority
  (`indexOf` gives the ordinal, `length` the total) and the map is the lookup authority for label and
  node, kept separate so a teardown can verify it is deleting its own entry (`entries.get(id) ===
  entry`) rather than one that a newer mount already replaced.
- The registration effect must be untracked. `register` reads `order` and writes `order`, and the
  teardown does both again. `BreadcrumbItem` therefore calls it through `untrack` in both directions;
  without that the item's `$effect` depends on state its own body mutates, which in Svelte 5 is a
  self-invalidating effect that ends in `effect_update_depth_exceeded` — a blank trail in the browser
  while SSR/prerender still reports the route healthy, so it is invisible to a status-code check.
- Collapse arithmetic. `collapsing` requires all three of: not `expanded`, `maxItems > 1`, and
  strictly more crumbs than the budget. `visibleAt(ordinal, count)` then keeps ordinal `0`
  unconditionally plus the tail where `count - ordinal <= maxItems - 1`, i.e. exactly `maxItems`
  crumbs survive and `hiddenCount = total - maxItems` hide. The budget counts the first crumb, so
  `maxItems={4}` over eight crumbs shows crumb 1, the toggle, then 6-7-8.
- The toggle is positioned, not reordered. The `<li>` holding the ellipsis button is the first
  child of the list, so the collapsed trail reads `… › root › … › current` the way a truncated path
  reads on a touch browser. Putting it *between* the survivors would need the items split into two
  groups, which would force the root to own the crumb list instead of the page.
- `display-none` rather than unmounting. The toggle element exists in every state and only flips
  its class. Unmounting on expand would (a) drop focus to `<body>` for a keyboard user who activated
  the button, since the focused node disappears in the same frame, (b) shift the `<ol>` children by
  one position and re-key every crumb's `$effect` teardown/registration cycle, and (c) make the first
  paint of an expanding trail a layout jump. `display: none` removes the element from both the layout
  and the accessibility tree, so a hidden toggle is not announced and not tabbable — `tabindex={-1}`
  is belt-braces for the same reason.
- `aria-expanded` is the state of the trail, not of the button. The button is a disclosure control
  for the hidden middle: while collapsed it reports `aria-expanded={false}`, and after expanding the
  whole element is hidden anyway. The hidden count rides in the accessible name ("Show full
  breadcrumb, 3 hidden") so the number is announced before activation, which `aria-expanded` alone
  cannot convey.
- Landmark roles. `<nav>` with `aria-label` is the region; the crumb list is an `<ol>` because the
  path is ordered and the count is meaningful. No `role="navigation"`/`role="list"` is re-declared —
  the native elements already carry those and redundant roles break some AT verbosity settings.
  Depth needs no extra attribute either: list position plus `aria-current="page"` is the whole
  contract, and there is deliberately no `aria-level` (that belongs to headings, and a trail whose
  middle is collapsed cannot promise stable levels anyway).
- No roving focus. The trail is a list of independent links, not a composite widget, so arrow-key
  handling would fight the browser's tab order and native list navigation. `onKeydown` is forwarded
  untouched for pages that want to add something (a `Home`/`End` jump, for instance), and the root
  never calls `preventDefault` itself.
- `textSize` is emitted on the `<nav>` as a real class, not just a `data-` attribute, so the whole
  trail scales from one prop; parts inherit it through the cascade rather than reading context.

## BreadcrumbItem.svelte

- Element choice is the only state machine. `href` present → `<a>`, absent →
  `<button type="button">`. A crumb is never a `<div onclick>`: that fails the a11y rules and loses
  Enter, middle-click, "open in new tab" and status-bar preview. Both faces carry
  `aria-current="page"` when resolved, and the resolution is `current || isLast`, so the common case
  needs no prop.
- Auto-current is derived from the registration order, not from markup position, which is why an
  item asks the context for `ordinalOf`/`total` instead of receiving an index prop. A page can render
  crumbs in any conditional order and the last live one still gets `aria-current`.
- The cost of that rule: `current` is additive, never exclusive — a crumb that sets `current` in
  the middle of a trail does not stop the rendered tail from resolving current too, so the nav ends up
  with two `aria-current="page"` values. Use `current` to make the *last* crumb explicit (the case
  where the page is also a link, or where auto-detection would fight a `disabled` tail); if a trail
  genuinely must stop before its tail, do not render the segments past the page.
- A current anchor keeps its `href`. Rewriting the last crumb to a button would drop the URL from
  the status bar and from "copy link", and it is a common pattern for a page to be its own refresh
  target. `aria-disabled` is used instead of the `disabled` attribute for the linked variant, because
  anchors have no `disabled` attribute at all.
- `class` order is the cascade order. `class` is appended after the state classes so a page can
  override colour and weight without a specificity fight, while the structural set (`row ycenter
  gap-xs min0`) stays first so a stray `box` from the page cannot flip the crumb's axis.
- `.link-plain` is keyed on `href`, not on the resolved anchor state. The original pass applied it
  only to live links, which left a current or disabled `<a>` rendering with the UA underline. The base
  set now branches on `href` presence and the colour/weight branches handle the states.
- The separator slot belongs to the crumb it precedes. Each `<li>` renders its own separator and
  hides it when `ordinal === 0`, so the glyph stays in the same list item as the text it divides and
  collapses together with a hidden crumb. Keeping the node mounted with `display-none` (rather than an
  `{#if}`) makes every crumb's DOM shape identical, which keeps the trail's flex wrapping predictable.
- The separator is `aria-hidden="true"` unconditionally. The chevron is decoration: the ordered
  list plus `aria-current` already convey position, and announced glyphs turn "Docs, chevron right,
  Setup, chevron right …" into noise. A custom `separator` snippet inherits the same hiding, so an
  authored glyph cannot leak into the announcement either.
- Icons come from `@fractaldesign/icons` (`luChevronRight`, `luEllipsis`); the repository bans inline
  SVG markup outright, so there is no path geometry in this family.

## context.ts

- The context value is all getters (`textSize: () => textSize`) rather than plain values. The root
  holds bindable/derived state, so a snapshot would freeze the first render's strings; getters keep
  the item's `$derived` chains live.
- Every accessor the items read exists in `FALLBACK_CONTEXT`, which is what makes a lone
  `<Breadcrumb.Item>` outside a root renderable (a static crumb with a visible separator) instead of
  throwing "trail.ordinalOf is not a function". The fallback reports `expanded: true` and `total: 0`
  so an orphan crumb never collapses and never claims to be last.
- `register` in the fallback returns a no-op teardown for the same reason: the item's `$effect` calls
  whatever it gets back and must not special-case the orphan path.

## breadcrumb-tokens.ts

- `BREADCRUMB_SEPARATOR_SPACINGS` is the closed set of horizontal-margin classes the separator slot
  may take; the union type keeps a page from passing an arbitrary class that the registry does not
  know. `mx-*` rather than a `gap-*` value because the separator is its own flex child between two
  faces and needs asymmetric breathing room on both sides.
- `BREADCRUMB_TOGGLE_CLASS` lives here because the root template cannot carry the long class string
  without a `{@const}` (illegal under a plain element), and an instance `<script>` may only declare
  types — a module-level `export const` belongs in the token file.

## Fractalstyler gaps

Every one of these was hit while building the family; none of them has a registered answer, so each
is worked around with an existing class rather than an invented token.

- No crumb/trail component class. The registry ships `.tag`, `.chip`, `.kbd`, `.badge` and
  `.code-in-p` for inline faces, but nothing like `.crumb` or `.breadcrumb`. Both faces and the toggle
  are therefore composed from utility strings (`BREADCRUMB_TOGGLE_CLASS` is a plain string, not a
  registered class), which means a themepack cannot restyle a breadcrumb trail as a unit — only
  through `class` per part.
- No hover-underline utility. Live links are the one case where a face should change on hover
  without gaining a box: `.state-hover` paints `--state-hover` across the whole face, which next to a
  text crumb reads as a button, and `.underline` is unconditional rather than a state. So anchors take
  `.link-plain` (colour-only hover, supplied by the class itself) and only the button variant gets
  `.state-hover pointer`. A registered `.state-underline` or `.link-underline-hover` would let both
  faces share one hover language.
- No per-crumb width cap. `.truncate` cannot do anything to the label while the `<li>` carries
  `.shrink-0`, and the vocabulary has no max-width token that is not also a `width: 100%` measure
  (`.width-*`, `.measure-*`) or a centred `.clamp-*`. `truncate` therefore sets only `wmin-sm` and the
  page has to pass a `width-*` class through `class` to actually see an ellipsis — see the `states`
  demo. A dedicated `.cap-sm`-style max-width-only token would let the prop be self-contained.
- No depth channel. Nothing in the vocabulary expresses nesting depth, and the numbers a page
  might want to drive from it (`--i` for the stagger, `--size` for `.sized`) are already claimed by
  other channels. The ordinal is emitted as `data-ordinal` instead, so any depth-scaled ink is an
  attribute selector a themepack would have to write itself.
- Icon size is not a class channel. The chevron and the ellipsis are sized with the `Icon`
  component's numeric `size` prop (12–14), because `.sized` sizes an element's box from `--size` and
  has no effect on a glyph the icon library renders. Consequence: separator glyphs do not follow
  `textSize`, so a `text-lg` trail still gets a 14px chevron.
- Two knobs for one intent around the separator. The trail gap lives in the `gap-xs` on the crumb
  face, while the separator breathes through `separatorSpacing` (`mx-*`). There is no registered class
  that ties an inline separator's spacing to the surrounding flex gap, so a page that widens the trail
  must remember to widen `separatorSpacing` too.

