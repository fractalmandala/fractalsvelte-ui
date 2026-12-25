# ChipGroup API

## ChipGroup.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | `[]` | Bindable list of selected chip values, in selection order. |
| `onValueChange` | `(value: string[]) => void` | `—` | Called whenever the selection changes. |
| `multiple` | `true \| false` | `true` | Allow several chips at once; in single mode the active chip can still be cleared by pressing it again. |
| `label` | `string` | `—` | Accessible name of the group. |
| `maxVisible` | `number` | `Infinity` | Chips shown before the rest fold behind a "+N more" chip; chips selected when it folds stay in view. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `secondary` | Global `data-variant` axis every chip inherits; the selected state rides the `[data-selected]` type rule. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | `data-size` height step inherited by every chip. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | `data-shape` corner preset inherited by every chip. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | `data-text-size` step inherited by every chip. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-bs` | Space between chips in the wrapping row. |
| `disabled` | `true \| false` | `false` | Disables toggling for the whole group. |
| `onkeydown` | `EventHandler` | `—` | Extra key handler run before the group's roving arrow-key navigation. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | The `ChipGroup.Chip` buttons, plus the automatic overflow chip. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## ChipGroup.Chip

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Value toggled in the group selection; identifies the chip for roving focus. |
| `label` | `string` | `value` | Text shown on the chip when no children snippet is given. |
| `disabled` | `true \| false` | `false` | Disables this chip only. |
| `onclick` | `EventHandler` | `—` | Extra click handler run before the chip toggles. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the chip button. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom chip content replacing the plain label text. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |
