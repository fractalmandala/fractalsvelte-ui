# Popover API

## Popover.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable open state of the floating popover. |
| `controller` | `PopupControllerHandle` | `—` | Connects an imperative `createPopoverController()` handle to the popover. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the popover opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | `—` | Called after opening or closing transitions finish. |
| `children` | `Snippet` | `—` | `Popover.Trigger` and `Popover.Portal` content. |

## Popover.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the trigger button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the trigger button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the trigger button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and label children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the trigger label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the label. |
| `iconOnly` | `true \| false` | `false` | Renders the trigger as a compact square icon button. |
| `openOnHover` | `true \| false` | `false` | Opens the popover on pointer hover in addition to click. |
| `openDelay` | `number` | `700` | Hover open delay in milliseconds when `openOnHover` is enabled. |
| `closeDelay` | `number` | `300` | Hover close delay in milliseconds when `openOnHover` is enabled. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Trigger button label and icon content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to attach popover listeners onto custom elements. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Popover.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target DOM element or selector where portal content mounts. |
| `disabled` | `true \| false` | `false` | Renders the popover inline instead of inside a portal when true. |
| `children` | `Snippet` | `—` | `Popover.Overlay` and `Popover.Content` elements. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Popover.Overlay

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `true \| false` | `false` | Keeps the backdrop scrim mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the overlay scrim element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ open }]>` | `—` | Optional content inside the backdrop overlay. |
| `child` | `Snippet<[{ props; open }]>` | `—` | Escape hatch snippet to render a custom backdrop element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Popover.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Surface fill, elevation, and backdrop recipe for the popover card. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the popover container. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md` | Inner padding inside the floating popover card. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-sm` | Maximum width rung of the floating popover container. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Vertical space between rows inside the popover card. |
| `side` | `top \| right \| bottom \| left` | `bottom` | Preferred placement side before collision flipping. |
| `sideOffset` | `number` | `8` | Distance in pixels from the trigger anchor. |
| `align` | `start \| center \| end` | `center` | Cross-axis alignment relative to the trigger anchor. |
| `forceMount` | `true \| false` | `false` | Keeps popover content mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the popover content element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ open }]>` | `—` | Interactive controls, copy, and `Popover.Arrow`. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet to render a custom floating container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Popover.Arrow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-inverse` | Arrow SVG fill colour matching the floating surface. |
| `width` | `number` | `12` | Width of the arrow SVG in pixels. |
| `height` | `number` | `6` | Height of the arrow SVG in pixels. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the arrow wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom arrow graphic replacing the default SVG polygon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom arrow element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Popover.Close

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill and border style of the close button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the close button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the close button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and label children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the close label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the label. |
| `iconOnly` | `true \| false` | `false` | Renders the close button as a compact square icon button. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the close button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Label or icon inside the close control. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom close element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## createPopoverController

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `(options?: PopupOpenOptions<Payload>) => Promise<PopupControllerResult<Result>>` | `—` | Opens the bound popover with optional payload and resolves on close. |
| `close` | `(returnValue?: Result, reason?: string) => void` | `—` | Closes the bound popover and settles the pending promise with a return value. |
| `openState` | `boolean` | `false` | Reactive read-only open state of the controlled popover. |
| `payload` | `Payload \| undefined` | `undefined` | Reactive read-only payload passed into the latest `open()` call. |
| `syncOpen` | `(nextOpen: boolean) => void` | `—` | Synchronizes controller state when the popover closes externally. |
| `handleUnmount` | `() => void` | `—` | Settles any active promise and closes state when `Popover.Root` unmounts. |
