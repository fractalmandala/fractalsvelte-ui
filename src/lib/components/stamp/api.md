# Stamp API

## Stamp.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `—` | Short label shown in the stamp, e.g. a date, an age or a state word. |
| `variant` | `solid \| soft \| plain` | `solid` | Fill treatment: `solid` paints the tone as the background, `soft` tints a surface behind tone-coloured ink, `plain` drops the fill. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `neutral` | Semantic status colour of the stamp. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height of the stamp; a square stamp takes the same value as its edge. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `curved` | Corner radius of the tile. |
| `position` | `inline \| top-start \| top-end \| bottom-start \| bottom-end` | `inline` | Corner of the nearest positioned ancestor the stamp is pinned to; `inline` flows with the text. |
| `square` | `true \| false` | `—` | Forces the 1:1 metric tile, or the text pill. Unset means square when the stamp has no text content. |
| `dot` | `true \| false` | `false` | Leading status dot painted in the stamp's ink colour. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font size step of the label and the dot. |
| `label` | `string` | `—` | Accessible name for an icon-only or dot-only stamp; visible text already names the stamp, so it is ignored then. |
| `icon` | `Snippet` | `—` | Leading glyph slot, normally an `Icon.Root`. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the stamp element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom body replacing `text`; turns the stamp into a pill by default. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## Stamp.Frame

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ratio` | `none \| 1-1 \| 3-2 \| 2-3 \| 4-3 \| 3-4 \| 16-9 \| 9-16` | `none` | Aspect ratio the host box is locked to, so pinned stamps land on a known frame. |
| `surface` | `main \| panel \| surface \| vacant` | `panel` | Background recipe of the host box. |
| `bordered` | `true \| false` | `true` | Subtle border around the host box. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `—` | Inner padding of the host box. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the host box. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Host content, plus the `position`-pinned `Stamp.Root` elements. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
