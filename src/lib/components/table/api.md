# Table API

## Table.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `elevated` | Fractalstyler surface for the wrapper around the table. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius of the wrapper, emitted as `data-shape`; the wrapper clips the table to it. |
| `striped` | `boolean` | `false` | Shades every even body row via `data-table striped`. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Base cell text size, emitted as `data-text-size` on the table. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Ink colour for the whole table. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the wrapper div. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the wrapper, added last. |
| `children` | `Snippet` | `—` | Table content: caption, head, body parts. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Table.Caption

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Caption text size, emitted as `data-text-size`. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-secondary` | Caption ink colour. |
| `ref` | `HTMLTableCaptionElement \| null` | `null` | Bindable reference to the caption element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes, added last. |
| `children` | `Snippet` | `—` | Caption text content; associated with the table by assistive tech. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<caption>`. |

## Table.Head

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLTableSectionElement \| null` | `null` | Bindable reference to the thead element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes, added last. |
| `children` | `Snippet` | `—` | Header rows built from `Table.Row` with `variant="header"` cells. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<thead>`. |

## Table.Body

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLTableSectionElement \| null` | `null` | Bindable reference to the tbody element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes, added last. |
| `children` | `Snippet` | `—` | Data rows built from `Table.Row`; an empty state is a full-span `Table.Cell`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<tbody>`. |

## Table.Row

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `selected` | `boolean` | `false` | Marks the row selected: adds the `selected` class and `data-selected` for the state fill. |
| `ref` | `HTMLTableRowElement \| null` | `null` | Bindable reference to the tr element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes, added last. |
| `children` | `Snippet` | `—` | Cells for the row. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<tr>`. |

## Table.Cell

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `data \| header` | `data` | Renders `td` for `data` and a real `th` for `header`. |
| `scope` | `col \| row` | `—` | `th` scope; defaults to `col` for header cells inside `Table.Head`, pass `row` for row headers in the body. Ignored on data cells. |
| `align` | `start \| center \| end` | `start` | Horizontal text alignment via `ta-c` / `ta-r`; `start` keeps the table default. |
| `colspan` | `number` | `—` | Column span, e.g. a full-width empty-state cell. |
| `rowspan` | `number` | `—` | Row span for grouped cells. |
| `ref` | `HTMLTableDataCellElement \| HTMLTableHeaderCellElement \| null` | `null` | Bindable reference to the rendered cell element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes, added last. |
| `children` | `Snippet` | `—` | Cell content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<th>` or `<td>`. |
