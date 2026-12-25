# Toast API

## Toast.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `side` | `top \| bottom` | `bottom` | Viewport edge the toast queue is anchored to. |
| `align` | `start \| center \| end` | `end` | Cross-axis placement of the queue along that edge. |
| `label` | `string` | `Notifications` | Accessible name of the `role="region"` live region. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between stacked toasts (inherited by `Toast.Stack`). |
| `controller` | `ToastController` | `—` | Queue returned by `createToastController()` rendered by `Toast.Stack`. |
| `contained` | `true \| false` | `false` | Pins the viewport to the nearest positioned ancestor instead of the window. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the region element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | `Toast.Stack` and any declarative `Toast.Item` elements. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Toast.Stack

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `Toast.Root gap` | Space between the toasts inside this stack. |
| `limit` | `number` | `5` | Maximum number of managed records rendered, newest kept. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Declarative `Toast.Item` elements rendered after the managed queue. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Toast.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `—` | Optional DOM id; also the id passed to `action.onClick`. |
| `open` | `true \| false` | `true` | Bindable visibility; auto-dismiss and close gestures set it false. |
| `title` | `string` | `—` | Bold headline rendered above the description. |
| `description` | `string` | `—` | Supporting text under the title. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `info` | Status tint of the icon, and `role="alert"` when `danger`. |
| `duration` | `number` | `5000` | Milliseconds before auto-dismiss; `0` or `Infinity` keeps it open. |
| `dismissible` | `true \| false` | `true` | Shows the close button and allows Escape and swipe dismissal. |
| `action` | `ToastActionData` | `—` | Inline action `{ label, onClick, keepsOpen }` under the text. |
| `version` | `number` | `0` | Bump to restart the countdown and content of an existing toast. |
| `showIcon` | `true \| false` | `true` | Renders the tone-default leading icon. |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `overlayed` | Card surface recipe providing the elevated toast look. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the card. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md` | Inner padding of the card. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Vertical space between the card body and its progress bar. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override passed to the auto title. |
| `onclose` | `(reason: ToastDismissReason) => void` | `—` | Called when the item requests dismissal with `timer`, `close`, `action`, `escape`, or `swipe`. |
| `onhidden` | `() => void` | `—` | Called once the exit animation finishes; used to prune the record. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the card element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Extra declarative content rendered under the description. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Toast.Title

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Turns the headline `text-danger` for danger toasts. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit colour override winning over the tone mapping. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Headline content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Toast.Description

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-secondary` | Colour class applied to the description text. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Supporting text content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Toast.Action

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `—` | Action button text. |
| `keepOpen` | `true \| false` | `false` | Keeps the toast open after the action runs (for undo chains). |
| `onclick` | `() => void` | `—` | Handler run before the dismissal request. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `link` | Fill and border style of the action button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the action button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the action button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and label children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the action label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the label. |
| `iconOnly` | `true \| false` | `false` | Renders the action as a compact square icon button. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Action button content after the optional label. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## Toast.Close

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Close notification` | `aria-label` of the close button. |
| `iconOnly` | `true \| false` | `true` | Compact square icon button (default lucide X glyph). |
| `onclick` | `() => void` | `—` | Handler run before the dismissal request. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill and border style of the close button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Height step of the close button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the close button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and label children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the close button label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the label. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom close content replacing the default icon. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## Toast.Progress

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Fill colour of the countdown bar; defaults to the theme colour. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius preset of the bar and its fill. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## createToastController

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `options.duration` | `number` | `5000` | Base lifetime in milliseconds for records that do not set `duration`. |
| `options.limit` | `number` | `5` | Oldest records beyond this count are dropped when a new toast is shown. |
| `toasts` | `readonly ToastRecord[]` | `[]` | Reactive queue, newest first, consumed by `Toast.Stack`. |
| `count` | `number` | `0` | Reactive number of records currently in the queue. |
| `show` | `(input: ToastInput) => string` | `—` | Pushes a record (or updates an existing `id`) and returns its id. |
| `update` | `(id: string, patch: Partial<ToastInput>) => void` | `—` | Morphs a record in place, bumps its `version`, and restarts its timer. |
| `dismiss` | `(id?: string) => void` | `—` | Marks one record, or all records without an id, as closing. |
| `remove` | `(id: string) => void` | `—` | Drops a record from the queue outright (used after the exit animation). |
