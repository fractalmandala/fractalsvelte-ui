# Copy Button API

## CopyButton.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string \| (() => string)` | `required` | Clipboard payload; a getter is resolved at click time. |
| `label` | `string` | `Copy` | `aria-label` and tooltip while idle. |
| `copiedLabel` | `string` | `Copied` | Text shown and announced during the confirmation window. |
| `timeout` | `number` (ms) | `2000` | How long the transient copied state persists before reverting. |
| `onCopy` | `(text: string) => void` | — | Called with the resolved payload after a successful copy. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `secondary` | Fill and border style of the button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius of the button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | — | Status colour that replaces the variant when set. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner padding; icon-only buttons get a square instead. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the button's children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size of the label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | — | Label colour override; also tints the check icon when unset falls through. |
| `iconOnly` | `true \| false` | `false` | Forces the square icon-button layout; implied when `children` is omitted. |
| `pending` | `true \| false` | `false` | Forces the busy, locked state from outside. |
| `type` | `button \| submit \| reset` | `button` | Native button type attribute. |
| `disabled` | `true \| false` | `false` | Blocks clicks and dims the button. |
| `onclick` | `(event: MouseEvent) => unknown` | — | Runs before the copy; call `preventDefault()` to cancel it. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<button>` element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Custom label content; replaced by `copiedLabel` while copied. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |
