# BottomNav API

## BottomNav.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Bottom navigation` | Accessible name set through `aria-label` on the `<nav>` element. |
| `activeId` | `string` | `''` | Bindable value of the current tab; empty falls back to per-item `active`. |
| `onActiveChange` | `(value: string) => void` | `—` | Called whenever the active tab value changes by click or activation. |
| `distribution` | `spread \| center \| start` | `spread` | How the items are spread across the bar width. |
| `badgeTone` | `neutral \| danger` | `neutral` | Default badge colouring for items that do not set their own `badgeTone`. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Space between the items inside the bar. |
| `roving` | `true \| false` | `true` | Keeps a single tab stop on the bar; arrow keys move focus between items. |
| `disabled` | `true \| false` | `false` | Makes every item inert and takes the bar out of the tab order. |
| `onKeydown` | `(event: KeyboardEvent) => void` | `—` | Called before the roving arrow handling; `preventDefault()` suppresses it. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<nav>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `BottomNav.Item` tabs of the bar. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<nav>`. |

## BottomNav.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Unique id matched against `BottomNav.Root.activeId`; also the default label text. |
| `label` | `string` | `value` | Visible caption below the icon when no `children` snippet is given. |
| `href` | `string` | `—` | Destination; with `href` the entry renders an `<a>`, without it a `<button>`. |
| `badge` | `string \| number` | `—` | Count pill shown next to the icon. |
| `badgeTone` | `neutral \| danger` | root `badgeTone` | Badge colouring for this item, overriding the bar default. |
| `disabled` | `true \| false` | `false` | Blocks activation and arrow-key focus entry for this tab. |
| `active` | `true \| false` | `false` | Marks this tab current while `BottomNav.Root.activeId` is empty. |
| `icon` | `Snippet` | `—` | Slot for the tab glyph, rendered above the caption. |
| `onclick` | `(event: MouseEvent) => void` | `—` | Click handler run before the bar updates `activeId`; `preventDefault()` skips it. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered `<a>` or `<button>`. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom caption replacing `label`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<a>` or `<button>`. |
