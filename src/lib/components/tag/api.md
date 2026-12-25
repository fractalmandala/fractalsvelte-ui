# Tag API

## Tag.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `—` | Accessible name of the tag list, set through `aria-label`. |
| `labelledBy` | `string` | `—` | Id of an external element naming the list through `aria-labelledby`. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| neutral` | `secondary` | `data-variant` axis inherited by every item that does not set its own. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | `data-tone` semantic fill inherited by every item; a resolved tone suppresses `data-variant`. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl` | `h-sm` | `data-size` height rung inherited by every item. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | `data-shape` corner preset inherited by every item. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg` | `text-sm` | `data-text-size` step inherited by every item. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg` | `gap-xs` | Space between tags in the row. |
| `wrap` | `true \| false` | `true` | Lets the row wrap onto new lines instead of overflowing. |
| `disabled` | `true \| false` | `false` | Greys the row out and blocks selecting or removing any tag. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `role="list"` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | The `Tag.Item` chips. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Tag.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Stable id reported to `onRemove` and used as the label text when `label` is absent. |
| `label` | `string` | `value` | Text shown on the chip. |
| `icon` | `IconData` | `—` | Leading glyph from `@fractaldesign/icons`, rendered decorative. |
| `leading` | `Snippet` | `—` | Custom slot before the label; replaces `icon` when given. |
| `trailing` | `Snippet` | `—` | Slot after the label for meta text, hidden from assistive tech. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| neutral` | root value | `data-variant` override for this chip. |
| `tone` | `neutral \| info \| success \| warning \| danger` | root value | `data-tone` override for this chip; omit it to inherit the row's tone. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl` | root value | `data-size` override for this chip. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | root value | `data-shape` override for this chip. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg` | root value | `data-text-size` override for this chip. |
| `selectable` | `true \| false` | `false` | Wraps the label in a real `button[type="button"]` with `aria-pressed` that toggles `selected`. |
| `selected` | `true \| false` | `false` | Bindable pressed state; drives `data-selected`, which the global type axes already style. |
| `removable` | `true \| false` | `false` | Adds the `.tag-remove` button that calls `onRemove`. |
| `removeLabel` | `string` | `Remove {label}` | Accessible name of the remove button. |
| `disabled` | `true \| false` | `false` | Disables this chip's own buttons on top of the row's `disabled`. |
| `onSelectedChange` | `(selected: boolean) => void` | `—` | Called after the pressed state flips. |
| `onRemove` | `(value: string) => void` | `—` | Called with the chip's `value` (falling back to its label) when remove is pressed. |
| `onclick` | `(event: MouseEvent) => void` | `—` | Extra handler run before the selectable label toggles. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the chip element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom label content replacing the plain text. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## Tag.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `required` | Group name, shown as the heading and wired through `aria-labelledby`. |
| `heading` | `true \| false` | `true` | Renders the visible heading; when false the label is only an `aria-label`. |
| `orientation` | `vertical \| horizontal` | `vertical` | Stacks the heading above the row, or puts them side by side. |
| `count` | `number` | `—` | Count rendered after the heading, for example the number of tags in the group. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg` | `gap-xs` | Space between the heading and the tag row. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-muted` | Colour class of the heading text. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `role="group"` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Usually one `Tag.Root` row. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
