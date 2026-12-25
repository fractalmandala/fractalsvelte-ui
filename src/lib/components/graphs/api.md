# Graphs API

## Graphs.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `vertical \| horizontal` | `vertical` | Plot direction consumed by `Graphs.Bars`: `vertical` renders a column chart, `horizontal` a bar chart. |
| `low` | `number` | `0` | Domain floor pushed to the value parts as a 0–1 fraction origin. |
| `high` | `number \| null` | `null` | Domain ceiling; `null` lets the root take the highest value registered by its series parts. |
| `format` | `(value: number) => string` | `defaultGraphsFormat` | Number formatter used by bar values, axis ticks, bullets and gauges. |
| `title` | `string` | `—` | Visible caption above the plot and the accessible name of the figure. |
| `caption` | `string` | `—` | Quiet right-aligned note beside the title, e.g. a unit or range. |
| `labelledBy` | `string` | `—` | Id of an external element that names the figure instead of `title`. |
| `height` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-xl` | Definite plot height in vertical orientation so column tracks can stretch by flex. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the plot, the axis and any stacked rows. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md` | Inset of the figure frame. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the figure frame. |
| `surface` | `elevated \| outlined \| vacant \| overlayed \| paneled \| glass` | `paneled` | Surface recipe of the figure frame. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font step inherited by labels; it also sets the ring thickness of `Graphs.Gauge`, which follows `0.3em`. |
| `highlight` | `number` | `-1` | Bindable datum index highlighted across series parts; `-1` means none. |
| `disabled` | `true \| false` | `false` | Dims the figure, blocks highlighting and disables bar buttons. |
| `onHighlightChange` | `(index: number) => void` | `—` | Called with the new highlight index whenever it changes. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the figure element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Series parts and `Graphs.Axis` drawn inside the figure. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Graphs.Bars

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `data` | `GraphsDatum[]` | `[]` | One `{ label, value, tone? }` entry per column or bar. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Series tone; a datum's own `tone` wins over it. Without either, bars follow the theme colour. |
| `selectable` | `true \| false` | `false` | Lets a bar button toggle the shared `highlight` index on the root. |
| `showValues` | `true \| false` | `false` | Prints the formatted value above each column, or after each horizontal bar. |
| `showLabels` | `true \| false` | `true` | Prints the datum label under each column, or before each horizontal bar. |
| `barHeight` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg` | `h-md` | Thickness of a horizontal bar; vertical columns stretch to the plot instead. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Space between columns or between bar rows. |
| `label` | `string` | `Bar series` | Accessible name of the series group. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the series container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Graphs.Stacked

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `rows` | `GraphsStackRow[]` | `[]` | One `{ label, segments }` row each; segment fractions are normalized to that row's total. |
| `tones` | `readonly Tone[]` | `GRAPHS_SERIES_TONES` | Tone cycle applied to segments by index when a segment sets no own tone. |
| `accent` | `string` | `—` | Segment label to emphasize; every other segment in every row is dimmed. |
| `barHeight` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg` | `h-md` | Thickness of each stacked track. |
| `showLabels` | `true \| false` | `true` | Prints the row label before each track. |
| `showTotals` | `true \| false` | `false` | Prints the summed value after each track. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between stacked rows. |
| `label` | `string` | `Stacked series` | Accessible name of the stacked group. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Graphs.Spark

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `data` | `number[]` | `[]` | Series values; the sparkline normalizes to its own minimum and maximum, not the root domain. |
| `labels` | `string[]` | `—` | Optional per-tick labels surfaced as tooltips. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Tone of the ticks; without it they follow the theme colour. |
| `height` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Definite tick-row height the bars stretch inside. |
| `gap` | `gap-xs \| gap-sm \| gap-overlap` | `gap-xs` | Space between ticks; `gap-overlap` fuses them into a ridge. |
| `showValue` | `true \| false` | `true` | Prints the latest value below the ticks. |
| `showTrend` | `true \| false` | `false` | Prints a first-to-last delta with a `.dot` marker in success or danger. |
| `label` | `string` | `Sparkline` | Accessible name used in the image label of the tick row. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the tick row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Graphs.Bullet

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `data` | `GraphsBulletDatum[]` | `[]` | One `{ label, value, target?, max?, tone?, ranges? }` entry per row. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Series tone for the value bar; a datum's own `tone` wins. |
| `max` | `number \| null` | `null` | Ceiling for every row; `null` falls back to the datum `max`, then the root domain. |
| `barHeight` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg` | `h-md` | Thickness of each bullet track. |
| `showTarget` | `true \| false` | `true` | Draws the target as a `.thumb` marker positioned by its own fraction. |
| `showLabels` | `true \| false` | `true` | Prints the row label and formatted value above each track. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between bullet rows. |
| `label` | `string` | `Bullet series` | Accessible name of the bullet group. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Graphs.Gauge

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `data` | `GraphsGaugeDatum[]` | `[]` | One `{ label, value, max?, start?, sweep?, tone? }` entry per ring. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Series tone; a datum's own `tone` wins over it. |
| `max` | `number` | `100` | Default ceiling of a ring when its datum sets no `max`. |
| `size` | `sm \| md \| lg` | `md` | Ring diameter pushed through `--size` into `.sized`; thickness still follows `textSize` of the root. |
| `showValue` | `true \| false` | `true` | Prints the formatted value beside each ring. |
| `showLabel` | `true \| false` | `true` | Prints the datum label beside each ring. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-lg` | Space between gauge items. |
| `label` | `string` | `Gauge set` | Accessible name of the gauge group. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Graphs.Axis

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ticks` | `number` | `4` | Number of intervals; `ticks + 1` labels are spread across the domain from `low` to the resolved high. |
| `format` | `(value: number) => string` | root `format` | Per-axis override of the value formatter. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the axis row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Graphs.Legend

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `items` | `GraphsLegendItem[]` | `[]` | One `{ label, tone? }` entry per key row; the marker is a `.dot` tinted through text colour. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-md` | Space between legend items. |
| `label` | `string` | `Series legend` | Accessible name of the legend list. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the legend container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
