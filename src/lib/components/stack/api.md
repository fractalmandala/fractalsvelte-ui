# Stack API

## Stack.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `horizontal \| vertical` | `vertical` | Stacking axis: `horizontal` lays children side by side, `vertical` stacks them. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-md` | Space between children on both axes. |
| `align` | `start \| center \| end` | `—` | Cross-axis alignment of the children. |
| `justify` | `start \| center \| end \| between \| around` | `—` | Main-axis distribution of the children. |
| `wrap` | `true \| false` | `false` | Lets children wrap onto more lines when they run out of room. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `—` | Optional padding around the stack. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Base font size inherited by the children. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the stack div element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Stacked content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
