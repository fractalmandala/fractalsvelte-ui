# Slider API

## Slider.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `single \| multiple` | `—` | Required mode selecting one thumb (`single`) or multiple range thumbs (`multiple`). |
| `value` | `number \| number[]` | `min \| []` | Bindable value (`single`) or array of thumb values (`multiple`). |
| `min` | `number` | `0` | Lowest selectable numeric value along the track. |
| `max` | `number` | `100` | Highest selectable numeric value along the track. |
| `step` | `number \| number[]` | `1` | Fixed increment size or discrete sorted snap array. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Axis of the slider track and arrow-key stepping. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour propagated to the default active range bar. |
| `disabled` | `true \| false` | `false` | Disables dragging and keyboard adjustments across all thumbs. |
| `autoSort` | `true \| false` | `true` | Automatically keeps multi-thumb values ordered when thumbs pass each other. |
| `dir` | `ltr \| rtl` | `ltr` | Direction values progress along the slider axis. |
| `thumbPositioning` | `contain \| exact` | `contain` | Keeps thumbs contained inside track bounds or aligned strictly to value percentage. |
| `trackPadding` | `number` | `—` | Extra SSR-safe padding percentage at both ends of the track. |
| `onValueChange` | `(value: number \| number[]) => void` | `—` | Called continuously whenever a thumb moves to a new value. |
| `onValueCommit` | `(value: number \| number[]) => void` | `—` | Called once a drag gesture or keyboard adjustment finishes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the slider root container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ thumbItems; tickItems; thumbs; ticks }]>` | `—` | Custom track, range, thumb, tick, and label markup overriding the default slider layout. |
| `child` | `Snippet<[{ props; thumbItems; tickItems }]>` | `—` | Escape hatch snippet to render a custom slider root element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Slider.Range

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Overrides the parent slider tone for the highlighted track fill. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the active range fill span. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional inner content inside the filled track span. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom range fill element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Slider.Thumb

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | `—` | Required zero-based index matching a thumb in `thumbItems`. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Diameter step of the circular or rounded thumb handle. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius preset of the thumb handle. |
| `disabled` | `true \| false` | `false` | Locks dragging and focus on this individual thumb. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the thumb span element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ active }]>` | `—` | Optional content inside the draggable thumb handle. |
| `child` | `Snippet<[{ props; active }]>` | `—` | Escape hatch snippet to render a custom thumb handle. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Slider.Tick

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | `—` | Required zero-based index matching a tick in `tickItems`. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the tick marker span. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional inner content for the tick marker. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom tick marker. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Slider.TickLabel

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | `—` | Required zero-based index of the tick being labelled. |
| `position` | `top \| bottom \| left \| right` | `top \| left` | Side of the track where the tick label sits. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the tick label span. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Text rendered for the tick mark. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom tick label. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Slider.ThumbLabel

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | `—` | Required zero-based index of the thumb whose value is displayed. |
| `position` | `top \| bottom \| left \| right` | `top \| left` | Side of the thumb where the floating value label renders. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the thumb label span. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Formatted numeric text shown alongside the thumb. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom thumb value label. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
