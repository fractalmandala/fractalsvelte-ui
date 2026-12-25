# Button API

## Button.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `primary` | Fill and border style of the button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius of the button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | — | Status colour that replaces the variant when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner padding; icon buttons get none. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the button's children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size of the label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | — | Overrides the label colour. |
| `iconOnly` | `true \| false` | `false` | Makes the button a square that holds a single icon. |
| `pending` | `true \| false` | `false` | Forces the busy, locked state from outside. |
| `href` | `string` | — | Renders a link instead of a button when set. |
| `type` | `button \| submit \| reset` | `button` | Native button type; ignored when `href` is set. |
| `disabled` | `true \| false` | `false` | Blocks clicks and dims the button. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `onclick` | `(event: MouseEvent) => unknown` | — | Click handler; returning a Promise locks the button until it settles. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Label and icons shown inside the button. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Button.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `horizontal \| vertical` | `horizontal` | Direction the grouped buttons are laid out. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the grouped buttons. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | The buttons to group. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
