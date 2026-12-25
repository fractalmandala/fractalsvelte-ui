# Spinner API

## Spinner.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Loading'` | Accessible `aria-label` announced by screen readers. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Square dimension rung of the spinner. |
| `textColor` | `TextColor` | `text-primary` | Stroke color class. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the wrapper span. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |
