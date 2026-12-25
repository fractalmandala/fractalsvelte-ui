# Rating Group API

## RatingGroup.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `0` | Bindable selected rating value between `min` and `max`. |
| `min` | `number` | `0` | Minimum allowed rating value (using `0` permits clearing). |
| `max` | `number` | `5` | Maximum rating value and total count of star items. |
| `allowHalf` | `true \| false` | `false` | Allows selecting half-step ratings such as `3.5`. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Direction items lay out and respond to arrow keys. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between adjacent rating items. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Item hit-area height step and star icon scale. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding the default `text-warning` active star tint. |
| `disabled` | `true \| false` | `false` | Blocks interaction across every item in the rating group. |
| `readonly` | `true \| false` | `false` | Preserves keyboard focusability without changing the value. |
| `required` | `true \| false` | `false` | Marks the hidden input as required for form submission. |
| `name` | `string` | `—` | Form field name rendering a synchronized hidden input when set. |
| `hoverPreview` | `true \| false` | `true` | Previews hovered rating values before clicking. |
| `onValueChange` | `(value: number) => void` | `—` | Called whenever the rating value changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rating group container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ items; value; max }]>` | `—` | Custom item markup overriding the default star items. |
| `child` | `Snippet<[{ props; items; value; max }]>` | `—` | Escape hatch snippet to render a custom rating group root. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## RatingGroup.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | `—` | Required zero-based position matching an entry in `items`. |
| `disabled` | `true \| false` | `false` | Disables clicking or selecting this individual star item. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ state }]>` | `—` | Custom star graphic receiving `'active'`, `'partial'`, or `'inactive'`. |
| `child` | `Snippet<[{ props; state }]>` | `—` | Escape hatch snippet to render a custom rating item element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
