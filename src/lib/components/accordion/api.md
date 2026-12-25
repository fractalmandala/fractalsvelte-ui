# Accordion API

## Accordion.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `single \| multiple` | `—` | Required selection mode allowing one or several open items. |
| `value` | `string \| string[]` | `"" \| []` | Bindable open item id (`single`) or array of open ids (`multiple`). |
| `orientation` | `horizontal \| vertical` | `vertical` | Direction items are stacked and navigated with arrow keys. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `""` | Space between stacked `Accordion.Item` blocks. |
| `disabled` | `true \| false` | `false` | Disables interaction across every accordion item. |
| `loop` | `true \| false` | `true` | Wraps arrow-key focus between the first and last headers. |
| `onValueChange` | `(value: string \| string[]) => void` | `—` | Called when open item selection changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the accordion root element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Accordion.Item` sections inside the accordion. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom accordion root. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Accordion.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `—` | Unique identifier matching this item in `Accordion.Root` `value`. |
| `disabled` | `true \| false` | `false` | Disables opening or closing this individual item. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the item wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Accordion.Header` and `Accordion.Content` for this section. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom item wrapper. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Accordion.Header

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3` | Sets the `aria-level` heading depth announced to screen readers. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the header container element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Holds the `Accordion.Trigger` button. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom header element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Accordion.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Title text shown beside the animated chevron icon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet overriding the built-in trigger button and chevron. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Accordion.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `true \| false` | `true` | Keeps content mounted in `.collapse` so CSS grid rows animate open and closed. |
| `hiddenUntilFound` | `true \| false` | `false` | Lets browser find-in-page expand a closed panel when enabled. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md pb-md` | Inner padding applied inside the revealed content container. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the content container element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Collapsible body content for the accordion section. |
| `child` | `Snippet<[{ props; open }]>` | `—` | Escape hatch snippet bypassing the default `.collapse` wrapper. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
