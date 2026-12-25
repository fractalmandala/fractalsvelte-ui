# Listbox API

## Listbox.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `single \| multiple` | `single` | Stores one picked value or an array of picked values. |
| `value` | `string \| string[]` | `'' \| []` | Bindable selected value or array of selected values. |
| `highlightedValue` | `string` | `''` | Bindable value of the highlighted option driving `aria-activedescendant`. |
| `label` | `string` | `—` | Accessible name set through `aria-label` on the listbox. |
| `labelledBy` | `string` | `—` | Id of an external element that names the listbox via `aria-labelledby`. |
| `describedBy` | `string` | `—` | Ids of external hint elements wired through `aria-describedby`. |
| `disabled` | `true \| false` | `false` | Blocks pointer and keyboard selection and drops the listbox out of the tab order. |
| `required` | `true \| false` | `false` | Sets `aria-required` so assistive tech announces a mandatory choice. |
| `name` | `string` | `—` | Hidden input name; one hidden input per selected value is rendered for form posts. |
| `loop` | `true \| false` | `false` | Wraps arrow and page navigation around the first and last option. |
| `allowDeselect` | `true \| false` | `false` | Lets a repeat activation of the selected option clear the single selection. |
| `selectOnFocus` | `true \| false` | `true` | Commits the selection while arrow, page, home, end and typeahead keys move the highlight. |
| `orientation` | `horizontal \| vertical` | `vertical` | Axis the arrow keys walk; also mirrored to `aria-orientation` and `data-orientation`. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the listbox frame. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding framing the option rows. |
| `maxHeight` | `none \| max-h-xs \| max-h-sm \| max-h-md \| max-h-bs \| max-h-lg \| max-h-xl` | `max-h-md` | Height cap of the scroll viewport; `none` lets the listbox grow with its options. |
| `onValueChange` | `(value: string \| string[]) => void` | `—` | Called whenever the selected value or array changes. |
| `onHighlightedChange` | `(value: string) => void` | `—` | Called when keyboard or pointer highlighting moves to another option. |
| `onBlur` | `(event: FocusEvent) => void` | `—` | Called after the highlight clears when focus leaves the listbox. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `role="listbox"` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Listbox.Item`, `Listbox.Group`, `Listbox.Separator` and `Listbox.Empty` rows. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Listbox.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Stored option value matched against `Listbox.Root.value`; also the default row text. |
| `label` | `string` | `value` | Human-readable label used for readouts, typeahead and screen-reader announcements. |
| `disabled` | `true \| false` | `false` | Skips the option in keyboard navigation and blocks pointer selection. |
| `indicator` | `true \| false` | `true` | Reserves the trailing slot that shows the checkmark for a selected option. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the option row. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Row text colour when the option is neither selected nor disabled. |
| `leading` | `Snippet<[{ selected; highlighted }]>` | `—` | Slot rendered before the label, for flags, avatars and icons. |
| `trailing` | `Snippet<[{ selected; highlighted }]>` | `—` | Slot rendered after the label, for meta text and shortcuts. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `role="option"` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ selected; highlighted }]>` | `—` | Custom row body replacing the default label text. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Listbox.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `—` | Heading text rendered inside the group when no `Listbox.GroupHeading` child is used; also the `aria-label` fallback. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `role="group"` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Listbox.GroupHeading` plus the grouped `Listbox.Item` rows. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Listbox.GroupHeading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font size step of the group heading. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-muted` | Heading text colour. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Category label; claims `aria-labelledby` for the enclosing `Listbox.Group`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<p>`. |

## Listbox.Separator

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `spacing` | `mx-xs \| mx-sm \| mx-md` | `mx-sm` | Horizontal inset pulled back from the listbox edge padding. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the presentational rule element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Listbox.Empty

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `No options` | Message shown when the option list is empty. |
| `icon` | `true \| false` | `true` | Shows the leading search glyph before the message. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the empty-state row. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-muted` | Empty-state text colour. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the presentational empty-state element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom message body replacing `text`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Listbox.Value

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | `''` | Text rendered while nothing is selected. |
| `separator` | `string` | `', '` | Joiner placed between selected labels. |
| `max` | `number` | `—` | Caps how many labels are joined before the overflow counter appears. |
| `moreLabel` | `(hidden: number) => string` | `+N` | Formats the overflow counter appended after `max` labels. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the readout. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Readout colour; muted automatically while the selection is empty. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the readout span. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ values; labels; empty }]>` | `—` | Custom readout body receiving the raw values and resolved labels. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |
