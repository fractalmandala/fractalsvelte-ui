# ColorPicker API

## ColorPicker.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `#000000` | Bindable colour, always stored and committed as lowercase `#rrggbb`. |
| `disabled` | `true \| false` | `false` | Default disabled state inherited by the native and hex parts. |
| `name` | `string` | `—` | Renders a hidden form input with this name carrying the current colour. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height rung children inherit through `data-size`. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset children inherit through `data-shape`. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the wrapper. |
| `children` | `Snippet` | `—` | `ColorPicker.Native` and `ColorPicker.Input` in any order. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## ColorPicker.Native

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `root size` | Overrides the inherited `data-size` height rung. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `root shape` | Overrides the inherited `data-shape` corner preset. |
| `disabled` | `true \| false` | `root disabled` | Disables the OS colour well button. |
| `label` | `string` | `Pick colour` | Accessible name exposed through `aria-label`. |
| `ref` | `HTMLInputElement \| null` | `null` | Bindable reference to the native `<input type="color">`. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the input. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<input>`. |

## ColorPicker.Input

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `root size` | Overrides the inherited `data-size` height rung. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `root shape` | Overrides the inherited `data-shape` corner preset. |
| `label` | `string` | `Hex colour` | Accessible name exposed through `aria-label`. |
| `fieldClass` | `ClassValue` | `—` | Extra Fractalstyler classes on the outer field wrapper. |
| `ref` | `HTMLInputElement \| null` | `null` | Bindable reference to the hex `<input>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the hex `<input>` element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<input>`. |
