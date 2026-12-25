# NavigationMenu API

## NavigationMenu.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable active navigation item value opening its panel. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Layout direction for items and keyboard arrow navigation. |
| `delayDuration` | `number` | `150` | Hover open delay in milliseconds before expanding panels. |
| `skipDelayDuration` | `number` | `300` | Grace window in milliseconds when moving between menu triggers. |
| `dir` | `ltr \| rtl` | `ltr` | Reading direction for keyboard navigation and animations. |
| `onValueChange` | `(value: string) => void` | `—` | Called when the active navigation item value changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the root `<nav>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `NavigationMenu.List` and `NavigationMenu.Viewport` children. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom root `<nav>` element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## NavigationMenu.Sub

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable active value inside a nested navigation group. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Keyboard navigation orientation for nested items. |
| `onValueChange` | `(value: string) => void` | `—` | Called when the nested item value changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the sub-menu container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Nested list, items, and links. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom sub-menu containers. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## NavigationMenu.List

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between top-level navigation items. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<ul>` navigation list. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `NavigationMenu.Item` entries. |
| `child` | `Snippet<[{ props; wrapperProps }]>` | `—` | Escape hatch snippet forwarding required `wrapperProps`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## NavigationMenu.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `—` | Identifier linking trigger/content state to `Root.value`. |
| `openOnHover` | `true \| false` | `true` | Opens the associated panel on pointer hover when true. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<li>` item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Trigger` + `Content` pair or a direct `NavigationMenu.Link`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom `<li>` items. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## NavigationMenu.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill and border style of the navigation trigger button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Height step of the trigger button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the trigger button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between label text and animated chevron caret. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the trigger label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the label. |
| `iconOnly` | `true \| false` | `false` | Renders a compact square button without horizontal text padding. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger `<button>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Trigger label text. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet replacing the default chevron trigger layout. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## NavigationMenu.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md` | Inner padding inside the floating navigation panel. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-md` | Maximum width rung of the dropdown panel content. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Vertical space between rows or grids inside the panel. |
| `forceMount` | `true \| false` | `false` | Keeps the panel content mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the panel content element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Navigation links and descriptions rendered inside the viewport. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom panel containers. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## NavigationMenu.Link

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `active` | `true \| false` | `false` | Marks the link current via `aria-current="page"` and selected fill. |
| `onSelect` | `(event: Event) => void` | `—` | Called when clicking the link (call `event.preventDefault()` to handle client routing). |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-sm` | Inner padding around the navigation link card or label. |
| `shape` | `rect \| mincurved \| modern \| curved` | `mincurved` | Corner radius preset of the hoverable link area. |
| `href` | `string` | `—` | Target URL rendered on the anchor element. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the anchor element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Link title and optional description. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom link elements. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## NavigationMenu.Viewport

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Overlay surface fill, border, and elevation for the dropdown panel. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the floating viewport panel. |
| `forceMount` | `true \| false` | `false` | Keeps the viewport DOM node mounted when all menus are closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the floating viewport element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional fallback viewport contents; active `Content` portals automatically. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom viewport shells. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## NavigationMenu.Indicator

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `true \| false` | `false` | Keeps the indicator mounted when all navigation panels are closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the active indicator element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional indicator visual markup aligned under the active trigger. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom indicator elements. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
