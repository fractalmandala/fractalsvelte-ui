# MentionInput API

## MentionInput.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable full text of the field, mention tokens included. |
| `query` | `string` | `''` | Bindable text typed after the active trigger symbol; use it to filter your option list. |
| `open` | `boolean` | `false` | Bindable popup state; the root drives it from the caret trigger but callers may force it. |
| `label` | `string` | `required` | Accessible name put on the field `aria-label` and the popup `aria-label`. |
| `symbols` | `readonly string[]` | `['@']` | Characters that start a mention; the popup queries for whichever one the caret sits after. |
| `multiline` | `true \| false` | `false` | Renders the field as a textarea and aborts a mention trigger at a line break. |
| `placement` | `auto \| top \| bottom` | `auto` | Where the popup opens relative to the caret anchor; `auto` prefers bottom and flips via CSS anchors. |
| `offset` | `number` | `6` | Pixels of gap between the caret anchor and the popup. |
| `maxQuery` | `number` | `48` | Maximum characters scanned backwards from the caret for a trigger symbol. |
| `spaceAfter` | `true \| false` | `true` | Appends a space after the accepted `@name` token. |
| `loop` | `true \| false` | `true` | Wraps ArrowUp/ArrowDown highlighting around the option list. |
| `showWhenEmpty` | `true \| false` | `false` | Keeps the popup open while zero options are registered so `MentionInput.Empty` can render. |
| `disabled` | `true \| false` | `false` | Disables the field and blocks the popup from opening. |
| `describedBy` | `string` | `—` | Ids appended to the field `aria-describedby` after the built-in status region id. |
| `onValueChange` | `(next: string) => void` | `—` | Called whenever typing or accepting a mention rewrites the text. |
| `onQueryChange` | `(query: string, symbol: string) => void` | `—` | Called with the live trigger query and the symbol that opened the popup. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the caret trigger opens or closes the popup. |
| `onSelect` | `(selection: { value; label; symbol; start }) => void` | `—` | Called after a mention token has been inserted. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the wrapper div carrying the anchor variables. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the wrapper. |
| `children` | `Snippet` | `—` | `MentionInput.Field`, `MentionInput.Popup` and any static decoration. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## MentionInput.Field

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | `''` | Placeholder text of the input or textarea. |
| `rows` | `number` | `4` | Visible text rows when the root is multiline. |
| `size` | `h-xs … h-3xl` | `h-lg` | Fixed height step of the single-line input. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius of the field frame. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `—` | Optional surface recipe added to the field frame. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step mirrored to `data-text-size` for the registry field rules. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Text colour of the control. |
| `ref` | `HTMLInputElement \| HTMLTextAreaElement \| null` | `null` | Bindable reference to the control element; registered into the root automatically. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the control element. |

## MentionInput.Popup

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius of the floating panel. |
| `maxHeight` | `none \| max-h-xs \| max-h-sm \| max-h-md \| max-h-bs \| max-h-lg \| max-h-xl` | `max-h-bs` | Height cap of the option viewport; `none` lets the panel grow. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-none` | Inner padding framing the option rows. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `role="listbox"` panel. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `MentionInput.Item` rows and the optional `MentionInput.Empty`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## MentionInput.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Stable identity of the option; also the default row text and id seed. |
| `label` | `string` | `value` | Displayed and inserted name; the mention token becomes `symbol + label`. |
| `detail` | `string` | `—` | Secondary line under the label, e.g. a role or e-mail. |
| `disabled` | `true \| false` | `false` | Skips the option in keyboard navigation and blocks acceptance. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the option row. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Row text colour when the option is not highlighted or disabled. |
| `leading` | `Snippet<[{ highlighted }]>` | `—` | Slot rendered before the label for avatars and icons. |
| `trailing` | `Snippet<[{ highlighted }]>` | `—` | Slot rendered after the label for meta text. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `role="option"` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ highlighted }]>` | `—` | Custom label body replacing the default text. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## MentionInput.Empty

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `No matches` | Message shown when the popup is open with zero registered options. |
| `icon` | `true \| false` | `true` | Shows the leading at-sign glyph before the message. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the message. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-muted` | Message text colour. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the presentation row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom body replacing the `text` message. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
