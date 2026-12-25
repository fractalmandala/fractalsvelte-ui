# SideNav API

## SideNav.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Sidebar navigation` | Accessible name set through `aria-label` on the `<nav>` element. |
| `activeId` | `string` | `''` | Bindable value of the current item; empty falls back to per-item `active`. |
| `onActiveChange` | `(value: string) => void` | `—` | Called whenever the active item value changes by click or activation. |
| `collapsed` | `true \| false` | `false` | Bindable icon-rail mode; labels, badges and group headings are hidden. |
| `roving` | `true \| false` | `true` | Keeps a single tab stop on the rail; arrow keys move focus vertically. |
| `disabled` | `true \| false` | `false` | Makes every item inert and takes the rail out of the tab order. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step inherited by the whole rail. |
| `header` | `Snippet` | `—` | Slot rendered above the item column, for the brand or a switch. |
| `footer` | `Snippet` | `—` | Slot rendered below the item column behind a top rule. |
| `onKeydown` | `(event: KeyboardEvent) => void` | `—` | Called before the roving arrow handling; `preventDefault()` suppresses it. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<nav>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `SideNav.Item`, `SideNav.Group` and `SideNav.Separator` rows. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<nav>`. |

## SideNav.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Unique id matched against `SideNav.Root.activeId`; also the default label text. |
| `label` | `string` | `value` | Visible item text when no `children` snippet is given; stays announced when collapsed. |
| `href` | `string` | `—` | Destination; with `href` the entry renders an `<a>`, without it a `<button>`. |
| `badge` | `string \| number` | `—` | Count or tag rendered in a pill after the label; hidden when collapsed. |
| `disabled` | `true \| false` | `false` | Blocks activation and arrow-key focus entry for this item. |
| `active` | `true \| false` | `false` | Marks this item current while `SideNav.Root.activeId` is empty. |
| `leading` | `Snippet` | `—` | Slot before the label, typically an icon; the only visible part when collapsed. |
| `trailing` | `Snippet` | `—` | Slot after the label for meta text; hidden when collapsed. |
| `onclick` | `(event: MouseEvent) => void` | `—` | Click handler run before the rail updates `activeId`; `preventDefault()` skips it. |
| `title` | `string` | `label` while collapsed | Tooltip text; defaults to the label only in collapsed icon-rail mode. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered `<a>` or `<button>`. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom item body replacing `label`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<a>` or `<button>`. |

## SideNav.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `—` | Group name; rendered as a built-in heading, or as `aria-label` while the rail is collapsed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `role="group"` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | The grouped `SideNav.Item` rows, or a `SideNav.GroupHeading` plus rows. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## SideNav.GroupHeading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font size step of the heading. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-muted` | Heading text colour. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the heading paragraph. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Heading text; renders nothing while the rail is collapsed. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<p>`. |

## SideNav.Separator

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `spacing` | `mx-xs \| mx-sm \| mx-md` | `mx-sm` | Horizontal inset of the rule inside the rail padding. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the presentational rule element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
