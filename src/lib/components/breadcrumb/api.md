# Breadcrumb API

A `<nav aria-label>` wrapping an ordered list of crumbs. Bits ships no breadcrumb part, so the
family is hand-rolled on standard elements and owns its own ARIA contract: `aria-current="page"` on
the resolved crumb, a decorative separator that is hidden for the first crumb, and a disclosure
button that reveals the collapsed middle of the trail.

## Breadcrumb.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | `'Breadcrumb'` | Accessible name of the `<nav>` landmark. Multiple trails on one page should each be named (`'Breadcrumb'`, `'Folder path'`, `'You are here'`) so screen readers can tell the regions apart. |
| `maxItems` | `number` | `0` | Crumb budget before collapsing. `0` or `1` disables collapsing entirely; otherwise the trail collapses while it holds more than `maxItems` crumbs, keeping the first crumb plus the last `maxItems - 1`. |
| `expanded` | `boolean` | `false` | Bindable collapse state. Only meaningful with `maxItems > 1`; expanding is one-way inside the component, so bind it when the page needs to collapse a trail again. |
| `onExpandedChange` | `(expanded) => void` | — | Fires whenever the toggle expands the trail, with the new state. External writes to `expanded` do not fire it, so a bound page stays the single source of truth. |
| `expandLabel` | `string` | `'Show full breadcrumb'` | Base accessible name of the collapse toggle. The live hidden-crumb count is appended to it, so a reader hears “Show full breadcrumb, 3 hidden”. |
| `textSize` | `TextSize` | `'text-sm'` | Size class applied to the `<nav>`, inherited by every crumb and separator unless a part overrides it through `class`. |
| `separator` | `Snippet` | — | Trail-wide separator override rendered in place of the default chevron. An item's own `separator` wins over this one. |
| `separatorSpacing` | `mx-xs \| mx-sm \| mx-md` | `'mx-xs'` | Horizontal margin class put on every separator slot, so the glyph keeps its own breathing room instead of inheriting the crumb gap. See `BREADCRUMB_SEPARATOR_SPACINGS`. |
| `leading` | `Snippet` | — | Non-crumb content rendered as the first `<li>` of the list — a “Docs:” prefix or a home glyph. It carries no crumb semantics and is never collapsed. |
| `onKeydown` | `(event) => void` | — | Escape hatch for the `<nav>` keydown handler. The family deliberately adds no roving focus, so this only forwards; call `event.preventDefault()` to claim a key. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<nav>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the `<nav>`, appended after the structural set. |
| `children` | `Snippet` | — | The `Breadcrumb.Item` list. Rendered after the toggle and the `leading` slot, so DOM order is toggle → leading → crumbs, which is also registration order. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<nav>`. |

## Breadcrumb.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Required crumb id. Used as the fallback text when neither `children` nor `label` is given, and as the identity the root registers the crumb under. |
| `label` | `string` | — | Plain text for the crumb. Overrides `value`; `children` overrides both. |
| `href` | `string` | — | When present the crumb renders an `<a>`, otherwise a `<button type="button">`. A current or disabled crumb keeps its `href` but loses link styling. |
| `current` | `boolean` | `false` | Force this crumb to be the current one. The last registered crumb already auto-resolves to current, so this is for making that explicit; it does not revoke the tail's own `aria-current` (see comments.md). |
| `truncate` | `boolean` | `false` | Adds `wmin-sm` to the face and ellipsis handling to its label span, so long names collapse to one line instead of wrapping the trail. The cap itself comes from the vocabulary: pass `width-sm` … `width-4xl` through `class`. |
| `separator` | `Snippet` | — | Per-crumb separator override; wins over the root's `separator`. Takes the slot before the crumb face, so it still disappears on the first crumb. |
| `disabled` | `boolean` | `false` | Muted ink with `pointer-events: none`, `aria-disabled`, a real `disabled` attribute on the button variant, and suppressed click handling on the anchor variant. A disabled tail still reports `aria-current`, because it is still the page. |
| `leading` | `Snippet` | — | Icon or badge rendered inside the crumb face, before its text, marked `aria-hidden` because the label already names it. |
| `onclick` | `(event) => void` | — | Click handler on the crumb face. Fires before the disabled guard, so call `event.preventDefault()` to stop navigation on a linked crumb. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the interactive face (`<a>` or `<button>`), not to the `<li>`. |
| `class` | `ClassValue` | `—` | Extra classes appended to the crumb face, after the state classes so they win the cascade. |
| `children` | `Snippet` | — | Content override inside the face. Falls back to `label`, then to `value`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<a>` or `<button>`. |
