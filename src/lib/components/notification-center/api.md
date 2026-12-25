# Notification Center API

## NotificationCenter.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `notifications` | `NotificationCenterEntry[]` | `[]` | The feed. Each entry carries `id`, `title`, optional `body`, `time`, `tone`, `group`, `read`, `icon`, `href` and `actor`. |
| `open` | `boolean` | `false` | Bindable open state of the overlay; proxied straight onto `Popover.Root`. |
| `filter` | `all \| unread` | `all` | Bindable read-state filter applied before the list renders. |
| `label` | `string` | `Notifications` | Accessible name shared by the trigger and the panel heading. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Fires whenever the overlay opens or closes, including outside clicks. |
| `onFilterChange` | `(filter: NotificationCenterFilter) => void` | `—` | Fires after the All/Unread filter changes. |
| `onReadChange` | `(entry, read: boolean) => void` | `—` | Fires for a single toggle or for every entry touched by Mark all read. |
| `onDismiss` | `(entry) => void` | `—` | Fires when an entry is dismissed or swept by Clear read. |
| `onSelect` | `(entry) => void` | `—` | Fires when an entry expands, so the host can route or fetch detail. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Trigger, Portal and panel parts. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## NotificationCenter.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `icon` | `IconData` | `luBell` | Glyph rendered when no `children` snippet is supplied. |
| `count` | `none \| dot \| badge` | `badge` | Unread affordance: nothing, a bare dot, or a capped numeric badge. |
| `label` | `string` | `—` | Overrides the root `label` inside the trigger's accessible name. |
| `variant` | `Variant` | `ghost` | Button variant forwarded to `Popover.Trigger`. |
| `size` | `Size` | `h-lg` | Height step forwarded to `Popover.Trigger`. |
| `shape` | `ControlShape` | `modern` | Corner radius step forwarded to `Popover.Trigger`. |
| `textSize` | `TextSize` | `text-md` | Label size when the trigger carries custom children. |
| `type` | `button \| submit \| reset` | `button` | Native button type. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the underlying button. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Replaces the icon-plus-count composition entirely. |

## NotificationCenter.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `HTMLElement \| string` | `—` | Mount target forwarded to `Popover.Portal`. |
| `disabled` | `boolean` | `false` | Renders the panel inline instead of portalled, for embedding. |
| `children` | `Snippet` | `—` | The panel and list parts. |

## NotificationCenter.Panel

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `heading` | `string` | `—` | Overrides the root `label` as the panel heading text. |
| `surface` | `OverlaySurface` | `elevated` | Floating surface treatment of the panel card. |
| `shape` | `ContainerShape` | `modern` | Corner radius step of the panel card. |
| `pad` | `Pad` | `pad-md` | Inner padding step of the panel card. |
| `gap` | `Gap` | `gap-sm` | Gap between header, body slot and footer. |
| `width` | `Width` | `width-bs` | Width step of the panel card. |
| `side` | `Side` | `bottom` | Preferred placement of the floating panel. |
| `sideOffset` | `number` | `12` | Distance in pixels from the trigger, fed to the positioning layer. |
| `align` | `Align` | `end` | Cross-axis alignment against the trigger. |
| `maxHeight` | `none \| max-h-xs \| max-h-sm \| max-h-md \| max-h-bs \| max-h-lg \| max-h-xl` | `max-h-lg` | Scroll cap applied to the panel body; `none` leaves it unbounded. |
| `filters` | `boolean` | `true` | Shows the All/Unread filter group in the header. |
| `markAll` | `boolean` | `true` | Shows the Mark all read action when unread entries exist. |
| `close` | `boolean` | `true` | Shows the dismiss button in the header. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the floating content element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Body slot, normally a single `NotificationCenter.List`. |

## NotificationCenter.List

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `empty` | `string` | `Nothing here yet.` | Supporting line in the empty state, under the "All clear" heading. |
| `groupHeadings` | `boolean` | `true` | Renders a rule-topped heading wherever an entry's `group` changes. |
| `unreadMarker` | `boolean` | `true` | Renders the leading dot on unread entries. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the scrollable list container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
