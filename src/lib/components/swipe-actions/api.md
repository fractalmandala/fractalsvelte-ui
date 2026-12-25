# SwipeActions API

## SwipeActions.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `—` | Accessible name for the list via `aria-label`. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Space between the rows. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `role="list"` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `SwipeActions.Row` items. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<ul>`. |

## SwipeActions.Row

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `required` | Accessible name of the row group, e.g. "Row: invoice from Nova". |
| `leading` | `SwipeAction[]` | `[]` | Actions revealed by swiping right; rendered in the track before the content. |
| `trailing` | `SwipeAction[]` | `[]` | Actions revealed by swiping left; rendered in the track after the content. |
| `open` | `boolean` | `false` | Bindable reveal state; set it programmatically to open the primary side (trailing when present). |
| `fullSwipe` | `true \| false` | `true` | Releasing past 85% of the measured side width runs that side's first action instead of staying open. |
| `threshold` | `number` | `48` | Pixels of travel from the rest position required before a release snaps open. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called whenever the row snaps open or closed. |
| `onSelect` | `(action: SwipeAction) => void` | `—` | Called with the action object before its own `onSelect` runs; handy for logging. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `li` clip element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the `li`. |
| `children` | `Snippet` | `—` | Row content; anything interactive inside is ignored by the swipe gesture. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<li>`. |

`SwipeAction` (array entry): `label` (string), `onSelect` (callback), `tone`
(`neutral | accent | info | success | warning | danger`, default `neutral`), `icon` (optional `Snippet`),
`disabled` (boolean), `keepRow` (boolean — stay revealed after running).
