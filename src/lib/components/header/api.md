# Header API

## Header.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `main \| panel \| surface \| vacant` | `surface` | Background recipe of the strip. |
| `bordered` | `true \| false` | `true` | Hairline under the strip. |
| `sticky` | `true \| false` | `true` | Keeps the strip pinned to the top of its scroll container. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `—` | Height override; unset keeps the theme's `--header-height`. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-md` | Space between the zones. |
| `pad` | `pad-none \| px-xs \| px-sm \| px-md \| px-bs \| px-lg \| px-xl \| px-2xl` | `—` | Inline padding override; unset keeps the theme's `--app-inline`. |
| `align` | `start \| center \| end` | `center` | Cross-axis alignment of the zones inside the strip. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step inherited by the zones. |
| `label` | `string` | `—` | Extra accessible name for the banner landmark. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `header` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Header.Leading`, `Header.Title`, `Header.Trailing`, or any free content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<header>`. |

## Header.Leading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the items in the group. |
| `align` | `start \| center \| end` | `center` | Cross-axis alignment of the items. |
| `wrap` | `true \| false` | `false` | Lets the group fold onto extra lines when it runs out of room. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `—` | Font size step for this group only. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Brand mark, wordmark, menu toggle, breadcrumbs. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Header.Title

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2` | Heading level, so the strip keeps a valid document outline. |
| `text` | `string` | `—` | Plain title text; ignored when the `children` snippet is used. |
| `align` | `start \| center \| end` | `start` | Text alignment inside the flexible middle zone. |
| `weight` | `normal \| medium \| semibold \| bold` | `semibold` | Stroke weight of the title text. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-bs` | Font size step of the title. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Title colour. |
| `truncate` | `true \| false` | `true` | Clips the title with an ellipsis instead of pushing the trailing zone out. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Rich title body: an icon, a status pill, a second line. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Header.Trailing

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the actions. |
| `align` | `start \| center \| end` | `center` | Cross-axis alignment of the actions. |
| `wrap` | `true \| false` | `false` | Lets the actions fold onto extra lines. |
| `flush` | `true \| false` | `true` | Pushes the group to the far edge with an auto margin. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `—` | Font size step for this group only. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Search field, theme switch, avatar, action buttons. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
