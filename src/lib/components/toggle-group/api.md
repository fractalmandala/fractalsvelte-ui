# Toggle Group API

## ToggleGroup.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `single \| multiple` | `—` | Required mode allowing one active item (`single`) or many (`multiple`). |
| `value` | `string \| string[]` | `"" \| []` | Bindable active value (`single`) or array of active values (`multiple`). |
| `orientation` | `horizontal \| vertical` | `horizontal` | Layout direction and arrow-key navigation axis. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between toggle items in the group. |
| `disabled` | `true \| false` | `false` | Disables every toggle item in the group. |
| `loop` | `true \| false` | `true` | Wraps arrow-key focus from the end of the group back to the start. |
| `rovingFocus` | `true \| false` | `true` | Uses arrow keys (`true`) or Tab (`false`) to move focus across items. |
| `onValueChange` | `(value: string \| string[]) => void` | `—` | Called when selected items change. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the toggle group container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `ToggleGroup.Item` controls in the group. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom group container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## ToggleGroup.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `—` | Required unique value tracked in `ToggleGroup.Root` `value`. |
| `disabled` | `true \| false` | `false` | Disables pressing or focusing this single item. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the toggle item. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the toggle item button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the toggle item. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icons and labels inside the item. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the item label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the item label. |
| `iconOnly` | `true \| false` | `false` | Makes the toggle item a compact square icon button. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the toggle item button. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ pressed }]>` | `—` | Label and icon content inside the item. |
| `child` | `Snippet<[{ props; pressed }]>` | `—` | Escape hatch snippet to render a custom toggle item element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
