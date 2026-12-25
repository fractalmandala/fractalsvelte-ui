# Avatar API

## Avatar.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-xl` | Diameter step of the square avatar frame. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius preset of the avatar container. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour applied to surface, border, and fallback text. |
| `loadingStatus` | `loading \| loaded \| error` | `loading` | Bindable loading status synced with `Avatar.Image`. |
| `delayMs` | `number` | `0` | Milliseconds to wait before switching from fallback to loaded image. |
| `onLoadingStatusChange` | `(status: 'loading' \| 'loaded' \| 'error') => void` | `—` | Called when the image loading status changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the avatar wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Avatar.Image` and `Avatar.Fallback` inside the avatar. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom avatar root. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Avatar.Image

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `—` | Image URL rendered when loaded successfully. |
| `alt` | `string` | `—` | Accessible alternative text describing the avatar image. |
| `ref` | `HTMLImageElement \| null` | `null` | Bindable reference to the rendered `<img>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom image element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Avatar.Fallback

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the fallback initials or icon. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour overriding inherited colour. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the fallback span element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Initials or fallback icon shown while image is missing or loading. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom fallback element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
