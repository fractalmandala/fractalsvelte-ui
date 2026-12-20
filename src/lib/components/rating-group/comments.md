# rating-group comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## context.ts

- `RatingGroupContextValue`: Shares parent `tone` and `size` settings from `RatingGroupRoot` to every `RatingGroupItem`.

## RatingGroupRoot.svelte

- `value`: Bindable numeric rating within `[min, max]`. @default 0
- `orientation`: Layout and arrow-key direction across rating items. @default 'horizontal'
- `gap`: Spacing between individual rating items. @default 'gap-sm'
- `size`: Height and square dimension step passed to default star items. @default 'h-md'
- `tone`: Optional status tone overriding active star foreground via `TONE_TEXT_CLASS` (defaults to `text-warning`).
- `children`: Optional snippet receiving `{ items, value, max }`; when omitted, renders a default row of star items.
- `class`: Additional Fractalstyler classes merged last.

## RatingGroupItem.svelte

- `index`: Zero-based star position rendered by `RatingGroupRoot`.
- `children`: Optional snippet receiving `{ state }` (`'active' | 'partial' | 'inactive'`); defaults to `@fractaldesign/icons/lucide` `luStar` / `luStarHalf`.
- `class`: Additional Fractalstyler classes merged last.
