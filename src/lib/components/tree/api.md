# Tree API

## Tree.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `single \| multiple` | `single` | Stores one selected node or an array of selected nodes. |
| `value` | `string \| string[]` | `'' \| []` | Bindable selected node value or array of selected values. |
| `expanded` | `string[]` | `[]` | Bindable list of open branch values. |
| `focusedValue` | `string` | `''` | Bindable value holding the roving tab stop, i.e. the node arrow keys move from. |
| `label` | `string` | `—` | Accessible name set through `aria-label` on the tree. |
| `labelledBy` | `string` | `—` | Id of an external element that names the tree via `aria-labelledby`. |
| `describedBy` | `string` | `—` | Ids of external hint elements wired through `aria-describedby`. |
| `disabled` | `true \| false` | `false` | Ignores keyboard and pointer interaction and fades the tree out. |
| `required` | `true \| false` | `false` | Sets `aria-required` so assistive tech announces a mandatory choice. |
| `name` | `string` | `—` | Hidden input name; one hidden input per selected node is rendered for form posts. |
| `selectOnFocus` | `true \| false` | `false` | Commits the selection whenever arrow, Home, End or typeahead keys move focus. |
| `indent` | `pl-xs \| pl-sm \| pl-md \| pl-bs \| pl-lg` | `pl-sm` | Fractalstyler padding utility added by every open `role="group"`, so depth accumulates without inline styles. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step carried by the tree and inherited by its rows. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the tree frame. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding framing the node rows. |
| `onValueChange` | `(value: string \| string[]) => void` | `—` | Called whenever the selected value or array changes. |
| `onExpandedChange` | `(expanded: string[]) => void` | `—` | Called when a branch opens or closes. |
| `onFocusedChange` | `(value: string) => void` | `—` | Called when the roving tab stop moves to another node. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `role="tree"` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Top-level `Tree.Item` nodes plus an optional `Tree.Empty` row. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Tree.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Stable node id used for selection, expansion and `aria-activedescendant`-free roving focus. |
| `label` | `string` | `value` | Node text shown in the row and used by typeahead and announcements. |
| `disabled` | `true \| false` | `false` | Skips the node in keyboard navigation and blocks selection. |
| `defaultExpanded` | `true \| false` | `false` | Seeds the node into `Tree.Root.expanded` the first time it mounts. |
| `expandOnClick` | `true \| false` | `true` | Toggles the branch when its row body is clicked, in addition to selecting it. |
| `leading` | `Snippet<[{ selected; expanded; focused; branch; level }]>` | `—` | Slot before the label, for file and folder glyphs. |
| `trailing` | `Snippet<[{ selected; expanded; focused; branch; level }]>` | `—` | Slot after the label, for counts, badges and shortcut hints. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `role="treeitem"` element carrying the tab stop. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the treeitem container. |
| `rowClass` | `ClassValue` | `—` | Extra Fractalstyler classes on the visual row inside the treeitem. |
| `groupClass` | `ClassValue` | `—` | Extra Fractalstyler classes on the `role="group"` wrapper of open children. |
| `children` | `Snippet` | `—` | Nested `Tree.Item` nodes; passing children is what makes the node a branch. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Tree.Empty

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `Nothing to show` | Message rendered when the tree has no nodes. |
| `icon` | `true \| false` | `true` | Shows the leading tree glyph before the message. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the empty row. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-muted` | Empty row text colour. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the presentational empty row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom message body replacing `text`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
