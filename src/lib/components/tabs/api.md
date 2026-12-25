# Tabs API

## Tabs.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `""` | Bindable value of the active tab. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Layout and arrow-key navigation axis of the tab list. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-md` | Space between the tab list and the active content panel. |
| `activationMode` | `automatic \| manual` | `automatic` | Switches tabs on focus (`automatic`) or on Enter or Space (`manual`). |
| `loop` | `true \| false` | `false` | Wraps keyboard focus from the last tab trigger back to the first. |
| `disabled` | `true \| false` | `false` | Disables all triggers inside the tab group. |
| `onValueChange` | `(value: string) => void` | `—` | Called when the active tab value changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the root container element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Tabs.List` and matching `Tabs.Content` panels. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom root container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Tabs.List

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the tab list element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Tabs.Trigger` controls displayed in the bar. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom tab list container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Tabs.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `—` | Required unique value linking this trigger to a `Tabs.Content` panel. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-bs` | Height step of the tab trigger button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the tab trigger. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the trigger label. |
| `disabled` | `true \| false` | `false` | Disables selecting or activating this tab trigger. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Label and icons rendered inside the tab trigger. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom trigger element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Tabs.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `—` | Required value matching the `Tabs.Trigger` that reveals this panel. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md` | Inner padding applied to the tab panel. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the tab panel element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Panel content shown when its tab is active. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom tab panel element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
