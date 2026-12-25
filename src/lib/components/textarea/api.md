# Textarea API

## Textarea.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable textarea value. |
| `invalid` | `boolean` | `false` | Sets `aria-invalid="true"` on the textarea. |
| `rows` | `number` | `4` | Visible line count. |
| `shape` | `ContainerShape` | `mincurved` | Corner radius step. |
| `surface` | `InlineSurface` | `—` | Optional surface override on the outer wrapper. |
| `textSize` | `TextSize` | `text-sm` | Font size step. |
| `textColor` | `TextColor` | `text-primary` | Text color class. |
| `fieldClass` | `ClassValue` | `—` | Extra classes on the outer field wrapper. |
| `ref` | `HTMLTextAreaElement \| null` | `null` | Bindable reference to the `<textarea>`. |
| `class` | `ClassValue` | `—` | Extra classes on the `<textarea>`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<textarea>`. |
