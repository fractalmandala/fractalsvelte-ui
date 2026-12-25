# Grid API

## Grid.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `cols` | `1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 7 \| 8 \| 9 \| 10 \| 11 \| 12` | `4` | Track count of the grid; the `grid-N` class folds columns down at smaller breakpoints. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-bs` | Space between cells on both axes. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `—` | Optional padding around the whole grid. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Base font size inherited by the cells. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the grid div element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Grid cells; wrap children in `Grid.Cell` to span tracks. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Grid.Cell

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `span` | `1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 7 \| 8 \| 9 \| 10 \| 11 \| 12` | `—` | Number of tracks the cell spans; omitted means a single track. |
| `grow` | `true \| false` | `false` | Adds `grow` so the cell flexes to fill leftover space in its row. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `—` | Optional padding inside the cell. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the cell div element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Cell content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
