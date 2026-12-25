# PasswordField API

## PasswordField.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable password text. |
| `visible` | `boolean` | `false` | Bindable reveal state; set via the toggle or bound externally. |
| `size` | `Size` | `h-lg` | Height rung of the field via `data-size`. |
| `shape` | `ControlShape` | `mincurved` | Corner radius of the field via `data-shape`. |
| `surface` | `InlineSurface` | `—` | Optional surface override on the field wrapper. |
| `textSize` | `TextSize` | `text-sm` | Font size step inside the input. |
| `textColor` | `TextColor` | `text-primary` | Input text color class. |
| `invalid` | `boolean` | `false` | Sets `aria-invalid="true"` on the input. |
| `disabled` | `boolean` | `false` | Disables both the input and the reveal toggle. |
| `readonly` | `boolean` | `false` | Blocks editing while the value stays visible and submittable. |
| `required` | `boolean` | `false` | Marks the input required inside a native form. |
| `showToggle` | `boolean` | `true` | Renders `PasswordField.Toggle` inside the field automatically. |
| `autocomplete` | `string` | `'current-password'` | Autofill hint; override with `'new-password'` in signup forms. |
| `fieldClass` | `ClassValue` | `—` | Extra Fractalstyler classes on the outer field wrapper. |
| `ref` | `HTMLInputElement \| null` | `null` | Bindable reference to the `<input>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the `<input>`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<input>`. |

## PasswordField.Toggle

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `showLabel` | `string` | `'Show password'` | Accessible name (`aria-label`) while the password is hidden. |
| `hideLabel` | `string` | `'Hide password'` | Accessible name (`aria-label`) while the password is visible. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the `<button>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the button. |
| `children` | `Snippet` of `{ visible }` | `—` | Custom glyph override receiving the current reveal state. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |
