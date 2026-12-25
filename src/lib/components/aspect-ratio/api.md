# Aspect Ratio API

## AspectRatio.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ratio` | `number` | `1` | Desired width-to-height ratio of the container. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the frame. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the inner aspect-ratio box. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Media or layout content sized inside the locked aspect frame. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom aspect-ratio element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
