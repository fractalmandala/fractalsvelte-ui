# LinkPreview API

## LinkPreview.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable open state of the floating link preview card. |
| `openDelay` | `number` | `300` | Delay in milliseconds before opening on hover. |
| `closeDelay` | `number` | `150` | Delay in milliseconds before closing after pointer leaves. |
| `disabled` | `true \| false` | `false` | Disables opening the preview card when true. |
| `ignoreNonKeyboardFocus` | `true \| false` | `false` | Suppresses opening on non-keyboard focus. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the link preview opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | `—` | Called after opening or closing transitions finish. |
| `children` | `Snippet` | `—` | `LinkPreview.Trigger` and `LinkPreview.Portal` content. |

## LinkPreview.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | `—` | Destination URL rendered on the anchor element. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override over the default themed link ink. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger anchor element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Inline anchor label content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom trigger anchor. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## LinkPreview.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target DOM element or selector where portal content mounts. |
| `disabled` | `true \| false` | `false` | Renders preview content inline instead of inside a portal when true. |
| `children` | `Snippet` | `—` | `LinkPreview.Content` element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## LinkPreview.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Surface fill, elevation, and backdrop recipe for the preview card. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the preview card. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md` | Inner padding inside the floating preview card. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-sm` | Maximum width rung of the preview card. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Vertical space between rows inside the preview card. |
| `side` | `top \| right \| bottom \| left` | `bottom` | Preferred placement side before collision flipping. |
| `sideOffset` | `number` | `8` | Distance in pixels from the anchor link. |
| `align` | `start \| center \| end` | `center` | Cross-axis alignment relative to the anchor link. |
| `forceMount` | `true \| false` | `false` | Keeps the preview card mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the preview content element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ open }]>` | `—` | Rich card body content and optional `LinkPreview.Arrow`. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet to render a custom floating container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## LinkPreview.Arrow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-inverse` | Arrow SVG fill colour matching the preview card surface. |
| `width` | `number` | `12` | Width of the arrow SVG in pixels. |
| `height` | `number` | `6` | Height of the arrow SVG in pixels. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the arrow wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom arrow graphic replacing the default SVG polygon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom arrow element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
