# Frame API

Hand-rolled: Bits UI ships no aspect/surface frame primitive. The registered `.frame-*` aspect classes
carry `aspect-ratio`, `overflow: hidden` and `position: relative`, so clipping is baked into the ratio.

## Frame.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ratio` | `1-1 \| 4-3 \| 3-4 \| 16-9 \| 9-16 \| 3-2 \| 2-3 \| null` | `null` | Fixed aspect via `.frame-*`; `null` is a free-height surface that stays `position: relative`. Arbitrary ratios have no registered class — see gaps. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `'elevated'` | Fractalstyler surface token applied to the box. |
| `shape` | `rect \| mincurved \| modern \| curved` | `'modern'` | Corner radius; `ContainerShape`. Radius only clips children while the frame overflows. |
| `pad` | `Pad` | `'pad-none'` | Inner inset drawn from the `pad-*` ladder; `pad-none` lets media run edge to edge. |
| `clip` | `boolean` | `true` | Adds `.overflow-hidden` on free-height frames; ratio frames already clip via `.frame-*`. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the frame box. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the box, added last. |
| `children` | `Snippet` | `—` | Frame content, typically `Frame.Media` then `Frame.Caption`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Frame.Media

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the media region. |
| `class` | `ClassValue` | `—` | Extra classes on the media region, added last. |
| `children` | `Snippet` | `—` | Image or media placed in the growable, `position: relative` area. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Frame.Caption

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `—` | Bold first line of the caption; omitted when empty. |
| `text` | `string` | `—` | Secondary line rendered under the title. |
| `align` | `xleft \| xcenter \| xright` | `'xleft'` | Cross-axis alignment of the caption column. |
| `textSize` | `TextSize` | `'text-sm'` | Caption text size. |
| `textColor` | `TextColor` | `'text-secondary'` | Ink for the secondary line; the title is always `text-primary`. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the caption element. |
| `class` | `ClassValue` | `—` | Extra classes on the caption, added last. |
| `children` | `Snippet` | `—` | Extra caption content appended after `title` and `text`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
