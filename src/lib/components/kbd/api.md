# Kbd API

## Kbd.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Height rung of the keycap. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius step. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `paneled` | Surface treatment class. |
| `textSize` | `TextSize` | `text-xs` | Font size step inside the keycap. |
| `textColor` | `TextColor` | `text-secondary` | Text color class. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<kbd>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Key label or symbol. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<kbd>`. |
