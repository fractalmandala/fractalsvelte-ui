# Switch API

## Switch.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `checked` | `true \| false` | `false` | Bindable on/off state of the switch. |
| `disabled` | `true \| false` | `false` | Blocks interaction and dims the track. |
| `required` | `true \| false` | `false` | Marks the switch as required for form validation. |
| `name` | `string` | `—` | Form field name submitted when included in a form. |
| `value` | `string` | `—` | Value submitted when the switch is checked inside a form. |
| `onCheckedChange` | `(checked: boolean) => void` | `—` | Called when the checked state toggles. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the switch button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ checked }]>` | `—` | Custom inner content overriding the default `Switch.Thumb`. |
| `child` | `Snippet<[{ props; checked }]>` | `—` | Escape hatch snippet to render a custom switch element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Switch.Thumb

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the thumb span element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ checked }]>` | `—` | Optional content rendered inside the sliding thumb. |
| `child` | `Snippet<[{ props; checked }]>` | `—` | Escape hatch snippet to render a custom thumb element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
