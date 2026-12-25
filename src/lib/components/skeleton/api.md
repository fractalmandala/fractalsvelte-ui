# Skeleton API

## Skeleton.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `loading` | `true \| false` | `true` | Shows the placeholder children while true; renders `content` once the data has arrived. |
| `label` | `string` | `Loading` | Text of the screen-reader-only node inside the `role="status"` region; empty string drops it. |
| `orientation` | `horizontal \| vertical` | `vertical` | Axis the placeholder children are stacked along; mirrored to `data-orientation`. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the placeholder children. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-full` | Width rung the placeholder region is capped to. |
| `motion` | `pulse \| shimmer \| none` | `pulse` | Default animation inherited by the shape parts below this root. |
| `fill` | `panel \| input \| surface \| button` | `panel` | Default background tone inherited by the shape parts below this root. |
| `content` | `Snippet` | `—` | Real markup rendered in place of the placeholders when `loading` is false. |
| `children` | `Snippet` | `—` | Placeholder parts shown while loading. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the `role="status"` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Skeleton.Block

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Height rung of the bar. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-full` | `width-full` | Width the bar is capped to inside its parent. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the bar. |
| `fill` | `panel \| input \| surface \| button` | inherited | Background tone; falls back to the nearest `Skeleton.Root` value. |
| `motion` | `pulse \| shimmer \| none` | inherited | Animation; falls back to the nearest `Skeleton.Root` value. |
| `grow` | `true \| false` | `false` | Adds `grow` so the bar flexes to fill leftover space in a horizontal root. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the decorative bar element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Skeleton.Text

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `lines` | `number` | `3` | Number of bars drawn; clamped to `1`–`12` by `SKELETON_MAX_LINES`. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Height rung of every line. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-full` | `width-full` | Width of all lines except the last. |
| `lastWidth` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-full` | `width-sm` | Width of the final line, the ragged edge of the paragraph. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the lines. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Space between the lines. |
| `fill` | `panel \| input \| surface \| button` | inherited | Background tone; falls back to the nearest `Skeleton.Root` value. |
| `motion` | `pulse \| shimmer \| none` | inherited | Animation; falls back to the nearest `Skeleton.Root` value. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the paragraph wrapper. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Skeleton.Avatar

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-xl` | Height rung; `square` keeps the width matched to it. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius preset of the portrait slot. |
| `fill` | `panel \| input \| surface \| button` | inherited | Background tone; falls back to the nearest `Skeleton.Root` value. |
| `motion` | `pulse \| shimmer \| none` | inherited | Animation; falls back to the nearest `Skeleton.Root` value. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the decorative square element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Skeleton.Button

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height rung of the control outline. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-full` | `width-sm` | Width the control outline is capped to. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the outline and of the bars inside it. |
| `fill` | `panel \| input \| surface \| button` | inherited | Background tone of the inner bars; falls back to the nearest `Skeleton.Root` value. |
| `motion` | `pulse \| shimmer \| none` | inherited | Animation of the inner bars; falls back to the nearest `Skeleton.Root` value. |
| `caption` | `true \| false` | `true` | Draws the flexing bar standing in for the control label. |
| `icon` | `true \| false` | `false` | Draws a leading square standing in for a control icon. |
| `grow` | `true \| false` | `false` | Adds `grow` so the control flexes to fill leftover space in a horizontal root. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the decorative control outline. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
