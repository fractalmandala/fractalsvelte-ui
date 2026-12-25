# SearchField API

## SearchField.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable search text. |
| `placeholder` | `string` | `Search…` | Placeholder hint shown while the field is empty. |
| `invalid` | `boolean` | `false` | Sets `aria-invalid="true"` so the field border takes the danger tone. |
| `loading` | `boolean` | `false` | Shows a spinning status indicator and sets `aria-busy`; hides the clear button. |
| `clearable` | `boolean` | `true` | Shows the trailing clear button while the field has text. |
| `shortcut` | `string` | `—` | Optional key hint (e.g. `⌘K`) rendered as a `kbd` chip when idle and empty. |
| `icon` | `boolean` | `true` | Shows the leading search icon inside the field. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height rung of the field wrapper via `data-size`. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the field via `data-shape`. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `—` | Optional inline surface override on the field wrapper. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size rung inside the input via `data-text-size`. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Input text colour class. |
| `disabled` | `boolean` | `false` | Disables the native input and hides the clear button. |
| `fieldClass` | `ClassValue` | `—` | Extra Fractalstyler classes on the outer field wrapper. |
| `ref` | `HTMLInputElement \| null` | `null` | Bindable reference to the `<input>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the `<input>` element. |
| `onsubmit` | `(value: string) => void` | `—` | Called when Enter is pressed in the field, with the current value. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<input>`. |
