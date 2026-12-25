# Chat Bubble API

## ChatBubble.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `side` | `own \| other` | `other` | Which end of the thread the message sits on; flips alignment and the avatar column. |
| `surface` | `panel \| button \| surface \| theme \| outlined \| glass` | `panel` | Bubble fill the body inherits from `chatSurfaceClass()`. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius step inherited by every body in the bubble. |
| `pad` | `Pad` | `pad-bs` | Inner padding step inherited by the body. |
| `gap` | `Gap` | `gap-xs` | Vertical gap between name, body and meta. |
| `textSize` | `TextSize` | `text-md` | Body text step inherited by `ChatBubble.Body`. |
| `measure` | `Measure` | `measure-md` | Reading measure capping the bubble column width. |
| `tail` | `true \| false` | `false` | Squares the body corners to stand in for a speech tail (Fractalstyler has no per-corner radius token). |
| `avatar` | `Snippet` | `—` | Avatar content the root places on the correct side of the column. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the bubble row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Name, body, meta and action parts. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## ChatBubble.Avatar

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `—` | Portrait source; omitted renders the initials fallback only. |
| `alt` | `string` | `—` | Accessible name of the portrait, defaulting to `name`. |
| `name` | `string` | `—` | Sender name used to derive two-letter initials. |
| `initials` | `string` | `—` | Explicit fallback glyphs, overriding the derived initials. |
| `size` | `Size` | `h-lg` | Height step of the avatar box. |
| `shape` | `ControlShape` | `round` | Corner radius step of the avatar box. |
| `side` | `own \| other` | `—` | Overrides the root side for the fallback glyphs. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference passed through to the avatar root. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom avatar content replacing the wrapped `Avatar` family. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## ChatBubble.Name

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `—` | Sender label shown above the bubble. |
| `textSize` | `TextSize` | `text-xs` | Label font size step. |
| `textColor` | `TextColor` | `text-secondary` | Label text colour. |
| `truncate` | `true \| false` | `true` | Ellipsise a long name instead of wrapping it. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the label. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Label content overriding `name`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## ChatBubble.Body

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `—` | Plain message text, used when no `children` snippet is given. |
| `surface` | `ChatSurface` | `—` | Overrides the surface inherited from the root. |
| `shape` | `ContainerShape` | `—` | Overrides the corner radius inherited from the root. |
| `pad` | `Pad` | `—` | Overrides the padding inherited from the root. |
| `textSize` | `TextSize` | `—` | Overrides the text step inherited from the root. |
| `textColor` | `TextColor` | `—` | Explicit ink override on top of the surface default. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the bubble surface. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Rich message content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## ChatBubble.Meta

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `time` | `string` | `—` | Human readable timestamp, for example `09:41`. |
| `datetime` | `string` | `—` | Machine timestamp written to the `datetime` attribute. |
| `status` | `sending \| sent \| delivered \| read` | `—` | Delivery state; `read` paints the glyph in the theme colour. |
| `statusIcon` | `true \| false` | `true` | Show the status glyph next to the timestamp. |
| `textSize` | `TextSize` | `text-xs` | Meta row font size step. |
| `textColor` | `TextColor` | `text-muted` | Meta row ink when the status is not `read`. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the meta row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Extra inline meta content, such as an edited marker. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## ChatBubble.Actions

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `Gap` | `gap-xs` | Space between action controls. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the action row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Action controls, usually ghost `Button.Root` icons. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
