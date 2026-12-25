# Meter API

## Meter.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `0` | Current measured scalar value within the range. |
| `min` | `number` | `0` | Lower bound of the meter range. |
| `max` | `number` | `100` | Upper bound of the meter range. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-xs` | Bar height step from the Fractalstyler ladder. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius preset for the gauge track and fill. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour applied to the meter fill bar. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the meter element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom indicator content overriding the default fill bar. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom meter element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
