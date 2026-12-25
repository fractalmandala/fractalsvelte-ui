# Card API

## Card.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `elevated` | Surface treatment class. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Container corner radius step. |
| `pad` | `Pad` | `pad-lg` | Inner padding step. |
| `gap` | `Gap` | `gap-md` | Gap between child blocks. |
| `tone` | `Tone` | `—` | Optional semantic tone. |
| `textColor` | `TextColor` | `text-primary` | Base text color class. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<section>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Card content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<section>`. |

## Card.Title

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `TextSize` | `text-md` | Title font size step. |
| `textColor` | `TextColor` | `text-primary` | Title text color. |
| `ref` | `HTMLHeadingElement \| null` | `null` | Bindable reference to the heading. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Heading text. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<h3>`. |

## Card.Description

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `TextSize` | `text-sm` | Description font size step. |
| `textColor` | `TextColor` | `text-secondary` | Description text color. |
| `ref` | `HTMLParagraphElement \| null` | `null` | Bindable reference to the paragraph. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Supporting copy. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<p>`. |

## Card.Footer

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `Gap` | `gap-sm` | Horizontal gap between footer actions. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<footer>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Footer actions or metadata. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<footer>`. |
