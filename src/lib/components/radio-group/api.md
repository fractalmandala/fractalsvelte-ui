# Radio Group API

## RadioGroup.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `""` | Bindable value of the selected radio item. |
| `orientation` | `horizontal \| vertical` | `vertical` | Direction the radio items and arrow keys move. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between radio items in the group. |
| `disabled` | `true \| false` | `false` | Disables all radio items in the group. |
| `required` | `true \| false` | `false` | Requires selecting a radio item for form submission. |
| `readonly` | `true \| false` | `false` | Allows focus and arrow navigation while blocking value changes. |
| `name` | `string` | `—` | Form field name for the hidden radio input. |
| `loop` | `true \| false` | `true` | Wraps arrow-key focus from the last item back to the first. |
| `onValueChange` | `(value: string) => void` | `—` | Called when the selected value changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the radio group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `RadioGroup.Item` controls and their labels. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom radio group container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## RadioGroup.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `—` | Required unique value identifying this radio option. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Diameter step of the radio indicator circle. |
| `disabled` | `true \| false` | `false` | Disables selecting or focusing this individual radio item. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the radio button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ checked }]>` | `—` | Custom inner indicator overriding the default radio dot. |
| `child` | `Snippet<[{ props; checked }]>` | `—` | Escape hatch snippet to render a custom radio item element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
