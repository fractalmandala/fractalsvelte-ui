# Separator API

## Separator.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `horizontal \| vertical` | `horizontal` | Direction of the divider line. |
| `decorative` | `true \| false` | `false` | Hides the separator from assistive technologies when purely visual. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Height step applied when `orientation` is vertical. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered divider element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional inner content rendered inside the separator. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom divider element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
