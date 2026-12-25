# ImageCropper API

## ImageCropper.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `crop` | `{ x, y, width, height }` (0–1 fractions) | `centered 80%` | Bindable crop rectangle as fractions of the visible (rotated) image. |
| `aspect` | `free \| 1-1 \| 16-9 \| 9-16 \| 4-3 \| 3-4 \| 3-2 \| 2-3` | `free` | Locks the crop rectangle to a fixed aspect ratio. |
| `zoom` | `number` | `1` | Bindable scale factor applied to the fitted image between `zoomMin` and `zoomMax`. |
| `zoomMin` | `number` | `1` | Lowest permitted zoom level. |
| `zoomMax` | `number` | `4` | Highest permitted zoom level. |
| `rotate` | `0 \| 90 \| 180 \| 270` | `0` | Bindable quarter-turn of the image; geometry and export fractions follow the rotated view. |
| `grid` | `true \| false` | `false` | Rule-of-thirds lines inside the selection. |
| `scrim` | `true \| false` | `true` | `bg-scrim` bands covering the area outside the selection. |
| `minSize` | `number` (0–1 fraction) | `0.05` | Smallest permitted crop width/height as a fraction of the image. |
| `disabled` | `true \| false` | `false` | Blocks all dragging; the viewport renders `dim pointer-none`. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the wrapper. |
| `children` | `Snippet` | `—` | `Viewport` (and its `Image` / `Selection` parts), plus anything else. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## ImageCropper.Viewport

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `frame` | `1-1 \| 16-9 \| 9-16 \| 4-3 \| 3-4 \| 3-2 \| 2-3` | `16-9` | Aspect frame of the stage, ignored when `height` is set. |
| `height` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `—` | Fixed height step instead of an aspect frame. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius of the clipped stage via `data-shape`. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the stage element. |
| `children` | `Snippet` | `—` | `Image` and `Selection` parts. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## ImageCropper.Image

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `src` | `string \| undefined` | `—` | Image URL; nothing renders while absent. |
| `alt` | `string` | `''` | Text alternative for the underlying `img`. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the positioned image layer. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## ImageCropper.Selection

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the selection rectangle. |
| `children` | `Snippet` | `—` | `Handle` parts (four corners in the full setup). |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## ImageCropper.Handle

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `corner` | `top-left \| top-right \| bottom-left \| bottom-right` | `required` | Which corner the handle resizes; picks the `pin-*` anchor and `cursor-*-resize`. |
| `label` | `string \| undefined` | `'Resize crop from the <corner> corner'` | `aria-label` override for the handle button; the default label carries the arrow-key hint (arrows resize, Shift+arrows move). |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-xs` | Handle diameter; `square` keeps the box square. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the handle button. |
| `children` | `Snippet` | `—` | Custom glyph inside the handle. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
