# Label API

## Label.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `for` | `string` | `—` | Connects the label to a form control by its `id`. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the label text. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Colour class applied to the label text. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered label element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Label content rendered inside the element. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom element with label attributes. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
