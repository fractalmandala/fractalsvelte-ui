# Dialog API

## Dialog.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable open state of the modal dialog. |
| `controller` | `PopupControllerHandle` | `—` | Connects an external `createDialogController()` handle to the dialog. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the dialog opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | `—` | Called after opening or closing transitions finish. |
| `children` | `Snippet` | `—` | `Dialog.Trigger` and `Dialog.Portal` content. |

## Dialog.Trigger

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
| `iconOnly` | `true \| false` | `false` | Makes the trigger a compact square icon button. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Trigger label and icon content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom trigger element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Dialog.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target DOM element or selector where portal content mounts. |
| `disabled` | `true \| false` | `false` | Renders the dialog inline instead of inside a portal when true. |
| `children` | `Snippet` | `—` | `Dialog.Overlay` and `Dialog.Content` elements. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Dialog.Overlay

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `true \| false` | `false` | Keeps the backdrop element mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the backdrop element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ open }]>` | `—` | Optional content inside the backdrop overlay. |
| `child` | `Snippet<[{ props; open }]>` | `—` | Escape hatch snippet to render a custom backdrop element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Dialog.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Surface fill, elevation, and backdrop recipe for the dialog box. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the dialog container. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-lg` | Inner padding around the dialog header, body, and footer. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-md` | Maximum width rung of the modal container. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-bs` | Vertical space between dialog header, body, and footer. |
| `dismissible` | `true \| false` | `true` | Allows closing via Escape key or clicking outside the dialog. |
| `onDismissAttempt` | `(reason: 'escape' \| 'outside') => void` | `—` | Called when a blocked Escape or outside click happens while `dismissible` is false. |
| `onEscapeKeydown` | `(event: KeyboardEvent) => void` | `—` | Callback fired when Escape is pressed inside the open dialog. |
| `onInteractOutside` | `(event: PointerEvent) => void` | `—` | Callback fired when clicking outside the open dialog. |
| `preventScroll` | `true \| false` | `true` | Locks document scrolling while the modal is open. |
| `escapeKeydownBehavior` | `close \| defer-otherwise-close \| defer-otherwise-ignore \| ignore` | `close` | Low-level Bits UI Escape key dismissal policy. |
| `interactOutsideBehavior` | `close \| defer-otherwise-close \| defer-otherwise-ignore \| ignore` | `close` | Low-level Bits UI outside-click dismissal policy. |
| `preventBodyPointerEvents` | `true \| false` | `true` | Sets `pointer-events: none` on body outside the dialog while open. |
| `forceMount` | `true \| false` | `false` | Keeps the dialog surface mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the dialog content element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ open }]>` | `—` | Header, body, and footer sections of the dialog. |
| `child` | `Snippet<[{ props; open }]>` | `—` | Escape hatch snippet to render a custom modal container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Dialog.Header

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the dialog title and description. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Dialog.Title` and `Dialog.Description`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<header>`. |

## Dialog.Title

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `—` | Heading level announced by `aria-level`. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `—` | Explicit font size step overriding `.card-title`. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Colour class applied to the title text. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the dialog title element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Heading text inside the dialog. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom title element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Dialog.Description

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `—` | Explicit font size step overriding `.card-desc`. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-secondary` | Colour class applied to the description text. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the description element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Explanatory text shown under the title. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom description element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Dialog.Body

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Vertical space between scrollable body blocks. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Main scrollable body content of the dialog. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Dialog.Footer

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between trailing footer action buttons. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Action buttons aligned at the bottom right. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<footer>`. |

## Dialog.Close

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill and border style of the close button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the close button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the close button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and label children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the close button label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the label. |
| `iconOnly` | `true \| false` | `false` | Renders the close control as a compact square icon button. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the close button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Label or icon inside the close button. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom close button. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## createDialogController

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `(options?: PopupOpenOptions<Payload>) => Promise<PopupControllerResult<Result>>` | `—` | Opens the bound dialog with an optional payload and AbortSignal, resolving on close. |
| `close` | `(returnValue?: Result, reason?: string) => void` | `—` | Closes the bound dialog and settles the pending promise with a return value. |
| `openState` | `boolean` | `false` | Reactive read-only open state of the controlled dialog. |
| `payload` | `Payload \| undefined` | `undefined` | Reactive read-only payload passed into the latest `open()` call. |
| `syncOpen` | `(nextOpen: boolean) => void` | `—` | Synchronizes controller state when the dialog opens or closes externally. |
| `handleUnmount` | `() => void` | `—` | Settles any active promise and closes state when `Dialog.Root` unmounts. |
