# PinInput API

## PinInput.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable verification string accumulated across cells. |
| `maxlength` | `number` | `6` | Total number of code cells rendered by the control. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-xl` | Square height step propagated to each `PinInput.Cell`. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset propagated to each `PinInput.Cell`. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Horizontal spacing between PIN input cells. |
| `disabled` | `true \| false` | `false` | Prevents typing, pasting, or focusing the backing input. |
| `inputmode` | `numeric \| text \| decimal \| tel \| search \| email \| url` | `numeric` | Virtual keyboard hint for mobile browsers. |
| `pattern` | `string` | `—` | Regular expression pattern allowed inside the backing `<input>`. |
| `textalign` | `left \| center \| right` | `center` | Caret and text alignment in the hidden backing `<input>`. |
| `onValueChange` | `(value: string) => void` | `—` | Called on each character entry or deletion. |
| `onComplete` | `(value: string) => void` | `—` | Fired automatically once `value.length` reaches `maxlength`. |
| `pasteTransformer` | `(text: string) => string` | `—` | Sanitizes or transforms pasted text before filling cells. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the outer pin-input container. |
| `inputRef` | `HTMLInputElement \| null` | `null` | Bindable reference to the hidden `<input>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[PinInputRootSnippetProps]>` | `—` | Optional custom cell renderer; defaults to rendering `PinInput.Cell` per cell. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## PinInput.Cell

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `cell` | `PinInputCell` | `required` | Cell state object (`char`, `isActive`, `hasFakeCaret`) yielded by `PinInput.Root`. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the cell `<div>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom character or mask glyph replacing default character/caret. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom cell containers. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
