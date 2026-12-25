# Timeline API

## Timeline.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `vertical \| horizontal` | `vertical` | Stacks items as a ruled column or lays them out as a row that wraps onto new lines. |
| `line` | `solid \| dashed \| none` | `solid` | Connector recipe between markers, drawn with the `bl-sub` / `bl-dash` border utilities. |
| `marker` | `dot \| number \| none` | `dot` | Bead rendered in each item's rail column; `number` prints the item ordinal. |
| `dense` | `true \| false` | `false` | Smaller beads and `text-xs` copy, for dashboards and audit trails. |
| `spacing` | `xs \| sm \| md \| bs \| lg \| xl` | `lg` | Rhythm between items: block padding inside the body column vertically, `gap-*` inline horizontally. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Base font size step inherited by the body column of every item. |
| `label` | `string` | `—` | Accessible name set through `aria-label` on the list. |
| `labelledBy` | `string` | `—` | Id of an external element naming the list through `aria-labelledby`. |
| `describedBy` | `string` | `—` | Ids of external hint elements wired through `aria-describedby`. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `ol` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Timeline.Item` entries, in the order they should be numbered. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<ol>`. |

## Timeline.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `date` | `string` | `—` | Shortcut for a `Timeline.Date` row rendered above the title. |
| `datetime` | `string` | `—` | Machine-readable timestamp placed on the `time` element's `datetime` attribute. |
| `title` | `string` | `—` | Shortcut for a `Timeline.Title` heading row. |
| `description` | `string` | `—` | Shortcut for a `Timeline.Description` paragraph row. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `neutral` | Semantic colour of the bead, resolved through the tone background recipes. |
| `current` | `true \| false` | `false` | Marks the live event: `data-current`, a glowing bead and heavier title ink. |
| `marker` | `Snippet<[{ index; total; current; ordinal }]>` | `—` | Replaces the built-in bead with custom markup, e.g. a `Tag` or an icon glyph. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `li` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the list item. |
| `children` | `Snippet<[{ index; total; current; ordinal }]>` | `—` | Body content after the shortcut rows; typically `Timeline.Content` panels. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<li>`. |

## Timeline.Date

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | item `date` | Printed timestamp; falls back to the owning item's `date` prop. |
| `datetime` | `string` | item `datetime` | ISO stamp for the `time` element's `datetime` attribute. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` when dense, else `text-sm` | Font size step of the row. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-theme` on the current item, else `text-muted` | Ink of the timestamp. |
| `mono` | `true \| false` | `true` | Monospaced digits so timestamps line up down the column. |
| `caps` | `true \| false` | `false` | Uppercases the label with the `tt-u` utility. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `time` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom content replacing `text`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<time>`. |

## Timeline.Title

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `—` | Heading text; renders nothing when both `text` and `children` are absent. |
| `level` | `2 \| 3 \| 4` | `3` | Heading tag emitted through `svelte:element`, so document outline stays honest. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-bs`, `text-sm` when dense | Font size step of the heading. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Ink of the heading. |
| `weight` | `weight-500 \| weight-600 \| weight-700` | `weight-600` on the current item, else `weight-500` | Stroke weight of the heading. |
| `truncate` | `true \| false` | `false` | Clips long titles to one line with `block truncate`. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom content replacing `text`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Timeline.Description

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `—` | Body copy; renders nothing when both `text` and `children` are absent. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm`, `text-xs` when dense | Font size step of the paragraph. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-secondary` | Ink of the paragraph. |
| `lead` | `true \| false` | `false` | Promotes the paragraph to `weight-500` for the first entry of a series. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `p` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom content replacing `text`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<p>`. |

## Timeline.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `outlined` | Panel recipe wrapping an item's payload. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius of the panel. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md` | Inner padding of the panel. |
| `gap` | `— \| gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the panel's own children. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the panel element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Anything that belongs to the event: diffs, avatars, buttons, code. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
