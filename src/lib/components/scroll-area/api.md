# Scroll Area API

## ScrollArea.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `hover \| scroll \| auto \| always` | `hover` | Controls when custom scrollbars fade in or remain visible. |
| `scrollHideDelay` | `number` | `600` | Delay in milliseconds before scrollbars hide after hover or scroll ends. |
| `dir` | `ltr \| rtl` | `ltr` | Text reading direction affecting horizontal and vertical bar placement. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scroll area root container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `ScrollArea.Viewport`, scrollbars, and optional corner element. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom scroll area container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## ScrollArea.Viewport

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scrollable viewport element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Scrollable body content rendered inside the viewport. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## ScrollArea.Scrollbar

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `horizontal \| vertical` | `—` | Required axis of the scrollbar track. |
| `forceMount` | `true \| false` | `false` | Forces the scrollbar track to remain mounted regardless of overflow. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scrollbar track element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom thumb content overriding the default `ScrollArea.Thumb`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom scrollbar element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## ScrollArea.Thumb

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `true \| false` | `false` | Keeps the thumb element mounted when scrollbar visibility fades out. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the draggable thumb handle. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional inner content inside the scrollbar thumb. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom thumb handle. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## ScrollArea.Corner

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the intersection corner box. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom markup inside the scrollbar corner square. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom corner element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
