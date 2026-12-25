# Input API

## Input.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable input value. |
| `invalid` | `boolean` | `false` | Sets `aria-invalid="true"` on the input. |
| `size` | `Size` | `h-lg` | Height rung of the field container. |
| `shape` | `ControlShape` | `mincurved` | Corner radius step of the field. |
| `surface` | `InlineSurface` | `—` | Optional surface override on the field wrapper. |
| `textSize` | `TextSize` | `text-sm` | Font size step inside the input. |
| `textColor` | `TextColor` | `text-primary` | Input text color class. |
| `fieldClass` | `ClassValue` | `—` | Extra classes on the outer field wrapper. |
| `ref` | `HTMLInputElement \| null` | `null` | Bindable reference to the `<input>` element. |
| `class` | `ClassValue` | `—` | Extra classes on the `<input>` element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<input>`. |
