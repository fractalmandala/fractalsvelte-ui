# Text API

## Text.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `as` | `span \| p \| div \| small` | `span` | Element the run renders as; `span` keeps it inline. |
| `tone` | `default \| secondary \| muted \| themed \| info \| success \| warning \| danger` | `default` | Semantic ink: `default` maps to the primary text colour, `themed` to the accent. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the run. |
| `weight` | `weight-300 \| weight-400 \| weight-500 \| weight-600 \| weight-700 \| weight-800` | `—` | Optional font weight rung. |
| `mono` | `true \| false` | `false` | Switches the run to the monospace font stack. |
| `truncate` | `true \| false` | `false` | One-line ellipsis truncation; also forces block display so the ellipsis can render. |
| `textColor` | `TextColor` | `—` | Explicit colour class; overrides `tone` when both are given. |
| `onclick` | `(event: MouseEvent) => void` | `—` | Passed through the attribute spread, so any native handler or attribute works the same way. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Text content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
