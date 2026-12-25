# Status API

## Status.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | `success` | Semantic tint of the pill (background, border, ink) via `data-tone`; ignored when `lite`. |
| `lite` | `boolean` | `false` | Outline mode: no tint, just a bordered pill with neutral ink. |
| `animated` | `boolean` | `false` | Pulses the integrated indicator dot to signal a live state. |
| `live` | `boolean` | `false` | Emits `role="status"` so changes inside the pill are announced. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Pill height step, emitted as `data-size`. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius, emitted as `data-shape`. |
| `label` | `string \| undefined` | `—` | Plain-text status label; the always-present text alternative for the colour cue. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Label text size, emitted as `data-text-size`. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Ink override applied on top of the tone tint. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the pill element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes, added last. |
| `children` | `Snippet` | `—` | Rich label content; wins over `label` when both are given. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## Status.Dot

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `—` | Ink class that paints the dot (it uses `currentColor`); when omitted the dot inherits the surrounding colour, which is how `Status.Root` tints it from the tone. |
| `label` | `string \| undefined` | `—` | Text alternative; when set the dot gets `role="img"` with this `aria-label`, otherwise it is `aria-hidden`. |
| `animated` | `boolean` | `false` | Applies `anim-pulse` so the dot fades in and out. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-lg` | Font step the dot's `0.25em` size is measured against, emitted as `data-text-size`. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the dot span. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes, added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |
