# Resizable API

## Resizable.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `horizontal \| vertical` | `horizontal` | Split axis; side-by-side panes or stacked panes. |
| `sizes` | `number[]` | `[]` | Bindable pane sizes as percentages summing to 100. |
| `onResize` | `(sizes: number[]) => void` | — | Called after a user drag, keyboard step or reset changes the layout. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the split container element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | `Resizable.Panel` and `Resizable.Handle` elements, interleaved. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Resizable.Panel

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `defaultSize` | `number` (percent) | — | Initial share of the split; unset panels divide the leftover evenly. |
| `minSize` | `number` (percent) | `10` | Smallest share the drag and keyboard maths allow. |
| `maxSize` | `number` (percent) | `90` | Largest share the drag and keyboard maths allow. |
| `minWidth` | `wmin-xs \| wmin-sm \| wmin-md \| wmin-bs \| wmin-lg \| wmin-xl` | — | Hard CSS floor token on the pane width (horizontal splits only). |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the pane element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Pane content; add your own `box pad-md` wrapper. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Resizable.Handle

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Resize panels` | `aria-label` announced on the splitter. |
| `withGrip` | `true \| false` | `true` | Shows the grip icon inside the bar. |
| `textColor` | `TextColor` | `text-muted` | Colour token for the grip icon. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the handle element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
