# Checkbox API

## Checkbox.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Control height step of the checkbox square. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the checkbox box. |
| `checked` | `true \| false` | `false` | Bindable checked state of the checkbox. |
| `indeterminate` | `true \| false` | `false` | Bindable mixed state shown with a minus icon. |
| `disabled` | `true \| false` | `false` | Prevents interaction and dims the checkbox. |
| `required` | `true \| false` | `false` | Marks the checkbox as required for form validation. |
| `readonly` | `true \| false` | `false` | Keeps focusability while blocking state changes. |
| `name` | `string` | `—` | Form field name submitted when included in a form. |
| `form` | `string` | `—` | Associates the hidden input with a form by `id`. |
| `value` | `string` | `—` | Item value added to or removed from a parent `Checkbox.Group`. |
| `onCheckedChange` | `(checked: boolean) => void` | `—` | Called when the checked state changes. |
| `onIndeterminateChange` | `(indeterminate: boolean) => void` | `—` | Called when the indeterminate state changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the checkbox button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ checked; indeterminate }]>` | `—` | Optional custom indicator content inside the checkbox. |
| `child` | `Snippet<[{ props; checked; indeterminate }]>` | `—` | Escape hatch snippet to render a custom checkbox element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Checkbox.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | `[]` | Bindable array of checked item values in the group. |
| `orientation` | `horizontal \| vertical` | `vertical` | Direction the child checkboxes are arranged. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between checkboxes in the group. |
| `disabled` | `true \| false` | `false` | Disables every checkbox inside the group. |
| `readonly` | `true \| false` | `false` | Prevents toggling checkboxes inside the group. |
| `required` | `true \| false` | `false` | Marks grouped checkboxes as required for form validation. |
| `name` | `string` | `—` | Shared form field name used across grouped inputs. |
| `onValueChange` | `(value: string[]) => void` | `—` | Called when the array of selected values changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the group container element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Checkbox rows and optional `Checkbox.GroupLabel`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom group container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Checkbox.GroupLabel

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the group heading. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-secondary` | Text colour applied to the group label. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the group label element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Text content of the group label. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom group label element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
