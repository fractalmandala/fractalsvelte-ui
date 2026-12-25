# Badge API

## Badge.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `neutral` | Visual treatment applied via `data-variant`. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Height rung of the badge. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius step of the badge. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Optional semantic status tone. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `—` | Optional Fractalstyler surface class. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font size step inside the badge. |
| `textColor` | `TextColor` | `—` | Optional explicit text color class. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the span element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Badge content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |
