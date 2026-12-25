# Progress API

## Progress.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` | `0` | Current completion value, or `null` for indeterminate state. |
| `min` | `number` | `0` | Minimum progress value. |
| `max` | `number` | `100` | Maximum completion value representing 100%. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-xs` | Track height step from the Fractalstyler ladder. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius preset for the track and fill indicator. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour applied to the indicator bar. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the progressbar element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom indicator content overriding the default bar. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom progressbar element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
