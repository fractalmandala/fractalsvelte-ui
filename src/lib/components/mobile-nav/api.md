# MobileNav API

## MobileNav.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable visibility of the sheet; also driven by `Trigger` and link taps. |
| `activeId` | `string` | `''` | Bindable value of the current link, marked `aria-current="page"`. |
| `onActiveChange` | `(value: string) => void` | `—` | Called when a link sets the active value. |
| `controller` | `PopupControllerHandle` | `—` | Imperative open/close controller from `createMobileNavController()`. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called whenever the sheet opens or closes, including Escape and backdrop. |
| `onOpenChangeComplete` | `(open: boolean) => void` | `—` | Called after the open/close transition finishes. |
| `children` | `Snippet` | `—` | `MobileNav.Trigger` and `MobileNav.Panel`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## MobileNav.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Button visual recipe written to `data-variant`. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the trigger button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the trigger. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Optional semantic tone replacing the variant. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Padding preset when `iconOnly` is false. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and label inside the trigger. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step written to `data-text-size`. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Optional explicit text colour. |
| `iconOnly` | `true \| false` | `true` | Square icon sizing; the hamburger glyph is shown when no children are given. |
| `type` | `submit \| reset \| button` | `button` | Native button type. |
| `label` | `string` | `Open navigation` | `aria-label` for the trigger when it renders only the icon. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger button. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom trigger content replacing the hamburger icon. |
| `child` | `Snippet` | `—` | Bits escape hatch replacing the whole trigger element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## MobileNav.Panel

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `side` | `start \| end \| top \| bottom` | `start` | Edge the sheet slides in from. |
| `title` | `string` | `''` | Heading text in the panel header and the accessible-name fallback. |
| `ariaLabel` | `string` | `title or Navigation` | Explicit `aria-label` for both the dialog and the inner `<nav>`. |
| `closeLabel` | `string` | `Close navigation` | `aria-label` of the built-in close button. |
| `overlay` | `true \| false` | `true` | Renders the dimmed, blurred backdrop behind the sheet. |
| `dismissible` | `true \| false` | `true` | Allows Escape and backdrop clicks to close; blocked attempts fire `onDismissAttempt`. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-sm` | Sheet width for the `start` and `end` sides. |
| `height` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-2xl` | Sheet height for the `top` and `bottom` sides. |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Surface recipe of the sheet. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the sheet. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-lg` | Inner padding framing the sheet. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-md` | Space between header, nav body and footer. |
| `header` | `Snippet` | `—` | Replaces the `title` heading in the sheet's first row; the close button is always rendered beside it. |
| `footer` | `Snippet` | `—` | Row below the nav body, separated by a hairline top border. |
| `onDismissAttempt` | `(reason: escape \| outside) => void` | `—` | Called instead of closing while `dismissible` is false. |
| `onEscapeKeydown` | `(event: KeyboardEvent) => void` | `—` | Bits Escape hook, called before the dismissible guard. |
| `onInteractOutside` | `(event: PointerEvent) => void` | `—` | Bits outside-interaction hook, called before the dismissible guard. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the Bits dialog content element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `MobileNav.Link` entries rendered inside the inner `<nav>`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## MobileNav.Link

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Unique id matched against `MobileNav.Root.activeId`; also the default label text. |
| `label` | `string` | `value` | Visible link text when no `children` snippet is given. |
| `href` | `string` | `—` | Destination; with `href` the entry renders an `<a>`, without it a `<button>`. |
| `badge` | `string \| number` | `—` | Count pill rendered after the label. |
| `current` | `true \| false` | `false` | Marks this link `aria-current="page"` while `activeId` is empty. |
| `disabled` | `true \| false` | `false` | Blocks activation and closing. |
| `closeOnClick` | `true \| false` | `true` | Closes the sheet after activating the link, the mobile drawer convention. |
| `leading` | `Snippet` | `—` | Slot before the label, typically an icon. |
| `onclick` | `(event: MouseEvent) => void` | `—` | Click handler run before activation; `preventDefault()` skips activation and closing. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered `<a>` or `<button>`. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom link body replacing `label`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<a>` or `<button>`. |
