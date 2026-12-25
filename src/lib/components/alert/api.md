# Alert API

## Alert.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | `neutral` | Semantic status tone. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `outlined` | Surface treatment class. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Container corner radius step. |
| `pad` | `Pad` | `pad-md` | Inner padding step. |
| `gap` | `Gap` | `gap-xs` | Vertical gap between title and description. |
| `textSize` | `TextSize` | `text-sm` | Base text size rung. |
| `textColor` | `TextColor` | `—` | Optional text color override. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Alert parts and body content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Alert.Title

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `TextSize` | `text-sm` | Title font size step. |
| `textColor` | `TextColor` | `—` | Optional title text color. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the title element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Title text. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<strong>`. |

## Alert.Description

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `TextSize` | `text-sm` | Description font size step. |
| `textColor` | `TextColor` | `text-secondary` | Description text color. |
| `ref` | `HTMLParagraphElement \| null` | `null` | Bindable reference to the paragraph. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Description content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<p>`. |
