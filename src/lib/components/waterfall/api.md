# Waterfall API

## Waterfall.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `bids` | `{ price: number; size: number; side?: buy \| sell }[]` | `[]` | Buy-side price levels rendered in the bid ladder column. |
| `asks` | `{ price: number; size: number; side?: buy \| sell }[]` | `[]` | Sell-side price levels rendered in the ask ladder column. |
| `maxVolume` | `number \| undefined` | `—` | Volume axis maximum; defaults to the largest `size` across both sides. |
| `side` | `buy \| sell \| both` | `both` | Which ladders to render: bids only, asks only, or the full depth book. |
| `animate` | `boolean` | `false` | Adds `anim-shimmer` to the volume fills for a live-tick feel. |
| `reveal` | `boolean` | `false` | Rows enter via `reveal` staggered by `--i` as they scroll into view. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `rect` | Corner radius of each volume fill. |
| `barHeight` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Height rung of each ladder row track. |
| `decimals` | `number` | `2` | Fraction digits used when formatting price labels. |
| `showHeader` | `boolean` | `true` | Render a `Waterfall.Header` caption row above the ladders. |
| `gap` | `"" \| gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Vertical spacing between ladder rows and between the two columns. |
| `priceLabel` | `string` | `Price` | Header caption for the price axis. |
| `sizeLabel` | `string` | `Size` | Header caption for the volume axis. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the outer wrapper. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the wrapper. |
| `children` | `Snippet \| undefined` | `—` | Custom body; when omitted renders the header and the bid/ask ladders. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Waterfall.Level

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `price` | `number` | `0` | Price printed on the left of the row, formatted with `decimals`. |
| `size` | `number` | `0` | Order size; the `--value` fill fraction is `size / maxVolume`. |
| `side` | `buy \| sell \| undefined` | `—` | Explicit colour side; falls back to the ladder column when unset. |
| `index` | `number` | `0` | Stagger position written to `--i` for the `reveal` entrance delay. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Waterfall.Header

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `priceLabel` | `string` | `Price` | Left column caption. |
| `sizeLabel` | `string` | `Size` | Right column caption. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the caption row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
