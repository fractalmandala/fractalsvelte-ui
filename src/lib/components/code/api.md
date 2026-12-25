# Code API

## Code.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Control height rung of the chip; the same steps GPUI used as a `min-height` are exact heights here. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius step of the chip. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass \| state-hover \| state-selected` | `state-hover` | Fill behind the code run, including the two control-state fills. |
| `border` | `border \| border-subtle \| border-strong \| border-dashed \| border-none` | `border-none` | Ring drawn around the chip. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step inside the chip. |
| `textColor` | `TextColor` | `—` | Optional ink class; unset inherits the surrounding text colour. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<code>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | The code fragment. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<code>`. |
