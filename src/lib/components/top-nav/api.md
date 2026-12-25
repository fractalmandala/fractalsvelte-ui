# TopNav API

## TopNav.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Main navigation` | Accessible name set through `aria-label` on the `<nav>` element. |
| `activeId` | `string` | `''` | Bindable value of the current link; empty falls back to per-link `active`. |
| `onActiveChange` | `(value: string) => void` | `—` | Called whenever the active link value changes by click or keyboard activation. |
| `variant` | `underline \| pill \| plain` | `underline` | Current-link treatment shared by all links through context. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-lg` | Space between the bar entries and between the links. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step inherited by the whole bar. |
| `uppercase` | `true \| false` | `false` | Letter-cases every link label via the Fractalstyler `.tt-u` recipe. |
| `roving` | `true \| false` | `true` | Keeps a single tab stop on the bar; arrow keys move focus between links. |
| `disabled` | `true \| false` | `false` | Makes every link inert and takes the bar out of the tab order. |
| `brand` | `Snippet` | `—` | Slot rendered before the links, for the logo or app title. |
| `actions` | `Snippet` | `—` | Slot pushed to the trailing edge, for search, avatar or buttons. |
| `onKeydown` | `(event: KeyboardEvent) => void` | `—` | Called before the roving arrow handling; `preventDefault()` suppresses it. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<nav>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `TopNav.Link` entries of the bar. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<nav>`. |

## TopNav.Link

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Unique id matched against `TopNav.Root.activeId`; also the default label text. |
| `label` | `string` | `value` | Visible link text when no `children` snippet is given. |
| `href` | `string` | `—` | Destination; with `href` the entry renders an `<a>`, without it a `<button>`. |
| `badge` | `string \| number` | `—` | Count or tag rendered in a pill after the label. |
| `disabled` | `true \| false` | `false` | Blocks activation and arrow-key focus entry for this link. |
| `active` | `true \| false` | `false` | Marks this link current while `TopNav.Root.activeId` is empty. |
| `leading` | `Snippet` | `—` | Slot before the label, typically an icon. |
| `onclick` | `(event: MouseEvent) => void` | `—` | Click handler run before the bar updates `activeId`; `preventDefault()` skips it. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered `<a>` or `<button>`. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom link body replacing `label`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<a>` or `<button>`. |
