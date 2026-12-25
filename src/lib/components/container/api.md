# Container API

## Container.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `measure-xs \| measure-sm \| measure-md \| measure-bs \| measure-lg \| measure-xl \| measure-2xl \| measure-3xl \| measure-4xl \| measure-full` | `measure-xl` | Measure the content is clamped to; each step centres via auto margins, `measure-full` stays uncapped. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-bs` | Gap between the stacked children inside the container. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `—` | Optional padding around the container content. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the wrapper div element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Container content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
