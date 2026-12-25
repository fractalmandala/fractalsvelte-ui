# HoverCard API

## HoverCard.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable open state of the hover card. |
| `openOnHover` | `true \| false` | `true` | Opens the card on pointer hover instead of on press. |
| `openDelay` | `number` | `300` | Delay in milliseconds before hovering opens the card. |
| `closeDelay` | `number` | `150` | Delay in milliseconds before the pointer leaving closes the card. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the hover card opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | `—` | Called after opening or closing transitions finish. |
| `children` | `Snippet` | `—` | `HoverCard.Trigger` and `HoverCard.Portal` content. |

## HoverCard.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `openOnHover` | `true \| false` | `inherits Root` | Per-trigger override of the Root hover behaviour. |
| `openDelay` | `number` | `inherits Root` | Per-trigger override of the hover open delay in milliseconds. |
| `closeDelay` | `number` | `inherits Root` | Per-trigger override of the hover close delay in milliseconds. |
| `disabled` | `true \| false` | `false` | Disables opening the card from this trigger. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override over the default themed link ink. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute of the trigger. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Inline trigger label content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom trigger element, such as an anchor. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## HoverCard.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target DOM element or selector where portal content mounts. |
| `disabled` | `true \| false` | `false` | Renders the card inline instead of inside a portal when true. |
| `children` | `Snippet` | `—` | `HoverCard.Content` element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## HoverCard.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Surface fill, elevation, and backdrop recipe for the card. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the card. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md` | Inner padding inside the floating card. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-sm` | Maximum width rung of the card. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Vertical space between rows inside the card. |
| `side` | `top \| right \| bottom \| left` | `bottom` | Preferred placement side before collision flipping. |
| `sideOffset` | `number` | `8` | Distance in pixels from the trigger anchor. |
| `align` | `start \| center \| end` | `center` | Cross-axis alignment relative to the trigger. |
| `forceMount` | `true \| false` | `false` | Keeps the card mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the card content element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Card body content and optional `HoverCard.Arrow` and `HoverCard.Close`. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet to render a custom floating container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## HoverCard.Arrow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-inverse` | Arrow SVG fill colour matching the card surface. |
| `width` | `number` | `12` | Width of the arrow SVG in pixels. |
| `height` | `number` | `6` | Height of the arrow SVG in pixels. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the arrow wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom arrow graphic replacing the default SVG polygon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom arrow element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## HoverCard.Close

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill and border style of the close control. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the close button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the close button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and label children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the close label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the label. |
| `iconOnly` | `true \| false` | `false` | Renders the close control as a compact square icon button. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the close button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Label or icon inside the close control. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom close element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
