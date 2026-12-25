# Pagination API

## Pagination.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | `required` | Total item count divided across `perPage` buckets. |
| `perPage` | `number` | `10` | Number of items displayed per page. |
| `siblingCount` | `number` | `1` | Number of page buttons visible immediately before and after the active page. |
| `page` | `number` | `1` | Bindable 1-indexed active page number. |
| `loop` | `true \| false` | `false` | Wraps arrow-key navigation from end to start when true. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Flex layout axis and arrow-key navigation direction. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between Prev, Page, Ellipsis, and Next controls. |
| `onPageChange` | `(page: number) => void` | `—` | Called whenever the active page changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the root pagination element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ pages; range; currentPage }]>` | `—` | Optional custom pagination layout overriding the default auto-rendered bar. |
| `child` | `Snippet<[{ props; pages; range; currentPage }]>` | `—` | Escape hatch snippet to render a custom pagination wrapper. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Pagination.PrevButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the previous-page button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Height step matching sibling page buttons. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the previous button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; square when no custom label children are passed. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and text inside custom labels. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the button label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override. |
| `iconOnly` | `true \| false` | `false` | Forces compact square padding even when custom content is supplied. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the previous button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional label replacing the default `luChevronLeft` icon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom previous-page controls. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Pagination.NextButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the next-page button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Height step matching sibling page buttons. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the next button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; square when no custom label children are passed. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and text inside custom labels. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the button label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override. |
| `iconOnly` | `true \| false` | `false` | Forces compact square padding even when custom content is supplied. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the next button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional label replacing the default `luChevronRight` icon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom next-page controls. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Pagination.Page

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `page` | `Page` | `required` | Page descriptor `{ type: 'page', value }` yielded by `Pagination.Root`. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Button style paired with Fractalstyler `[data-selected]` highlighting. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Uniform height and width step of page buttons. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the page button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Tight inner padding keeping multi-digit page numbers legible. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Flex gap when custom content is rendered inside the page button. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the page number. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the page `<button>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom page display replacing Bits UI's default `{page.value}`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom page button elements. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
