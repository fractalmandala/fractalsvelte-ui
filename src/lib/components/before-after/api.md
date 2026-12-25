# BeforeAfter API

## BeforeAfter.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` (0–100) | `50` | Bindable divider position as a percentage of the surface width. |
| `label` | `string` | `'Before and after comparison'` | `aria-label` for the grouped comparison surface. |
| `frame` | `1-1 \| 16-9 \| 9-16 \| 4-3 \| 3-4 \| 3-2 \| 2-3` | `16-9` | Aspect-ratio frame of the surface via the matching `frame-*` class. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset emitted as `data-shape` on the surface. |
| `step` | `number` | `2` | Percentage the slider handle moves per Arrow key press. |
| `disabled` | `true \| false` | `false` | Blocks pointer and keyboard changes; the surface renders `dim pointer-none`. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the surface element. |
| `children` | `Snippet` | `—` | `Before`, `After`, `Divider`, and `Handle` parts. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## BeforeAfter.Before

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string \| undefined` | `—` | Optional chip pinned to the top-left corner via `pin-tl bg-scrim`. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the clipped pane. |
| `children` | `Snippet` | `—` | Pane content; reflows inside the clipped width. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## BeforeAfter.After

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string \| undefined` | `—` | Optional chip pinned to the top-right corner via `pin-tr bg-scrim`. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the full-bleed pane. |
| `children` | `Snippet` | `—` | Pane content; fills the whole surface underneath the before pane. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## BeforeAfter.Divider

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `thickness` | `number` (0.05–4, % of surface width) | `0.3` | Width of the vertical split line drawn by `.fill`. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the divider element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## BeforeAfter.Handle

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Comparison position'` | `aria-label` of the `role="slider"` handle button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-bs` | Handle diameter; `.thumb` keeps the box square. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the handle button. |
| `children` | `Snippet` | `—` | Custom glyph replacing the default left/right chevrons. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
