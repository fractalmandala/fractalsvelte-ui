# RangeSlider API

## RangeSlider.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `low` | `number` | `25` | Bindable value of the lower thumb, clamped to the range and snapped to `step`. |
| `high` | `number` | `75` | Bindable value of the upper thumb, clamped to the range and snapped to `step`. |
| `min` | `number` | `0` | Lowest value either thumb can reach. |
| `max` | `number` | `100` | Highest value either thumb can reach. |
| `step` | `number` | `1` | Increment for arrow keys and pointer snapping; decimals are honoured. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Axis of the channel and of the drag and keyboard maths. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status tone inherited by `RangeSlider.Fill`. |
| `size` | `h-sm \| h-md \| h-bs \| h-lg \| h-xl` | `h-md` | Thumb size, also the inset used when `positioning` is `contain`. |
| `channel` | `h-xs \| h-sm \| h-md` | `h-xs` | Thickness of the default `RangeSlider.Track`. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `curved` | Corner preset inherited by both thumbs. |
| `divisions` | `number` | `0` | Tick count for the auto-rendered `RangeSlider.Scale`; `0` renders no scale. |
| `gap` | `number` | `0` | Minimum value separation kept between the two thumbs while `allowCross` is off. |
| `allowCross` | `true \| false` | `false` | Lets a dragged thumb pass the other one, swapping `low` and `high` and following the drag. |
| `positioning` | `contain \| exact` | `contain` | `contain` insets each thumb by half its size; `exact` maps value fractions straight to channel length. |
| `label` | `string` | `—` | Accessible name for the pair, emitted as `aria-label` on the `role="group"` root. |
| `disabled` | `true \| false` | `false` | Blocks dragging and keyboard input, dims the control, and drops both thumbs out of the tab order. |
| `onRangeChange` | `(range: { low, high }) => void` | `—` | Fired whenever either thumb moves to a new snapped value. |
| `onRangeCommit` | `(range: { low, high }) => void` | `—` | Fired once when a pointer gesture or keyboard adjustment finishes. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the range slider root. |
| `children` | `Snippet` | `—` | Custom content replacing the default `Track`/`Fill`/`Thumb`/`Scale` composition. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes merged last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## RangeSlider.Track

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `channel` | `h-xs \| h-sm \| h-md` | root `channel` | Overrides the channel thickness inherited from the root. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the channel element; registers it for measurement and pointer geometry. |
| `children` | `Snippet` | `—` | Content inside the channel, typically `RangeSlider.Fill` and the two thumbs. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes merged last. |

## RangeSlider.Fill

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | root `tone` | Overrides the inherited tone of the selected span. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the fill element. |
| `children` | `Snippet` | `—` | Optional content inside the selected span. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes merged last. |

## RangeSlider.Thumb

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `index` | `0 \| 1` | `0` | Which bound this thumb controls: `0` is `low`, `1` is `high`. |
| `size` | `h-sm \| h-md \| h-bs \| h-lg \| h-xl` | root `size` | Thumb size; the registered `.thumb` derives its width from this height. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | root `shape` | Corner preset for this thumb, overriding the layered radius inside `.thumb`. |
| `marks` | `number` | `0` | Groove lines drawn on the thumb face; ignored when `children` is supplied. |
| `label` | `string` | `Lower bound / Upper bound` | Accessible name for this thumb's `aria-label`. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the thumb element. |
| `children` | `Snippet<[{ dragging, value }]>` | `—` | Custom thumb content; receives the drag state and this thumb's value. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes merged last. |

## RangeSlider.Scale

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `divisions` | `number` | root `divisions` | Tick count, spread evenly between `min` and `max`. |
| `showValue` | `true \| false` | `false` | Renders the formatted numeric label next to each tick. |
| `format` | `(value: number) => string` | `String` | Formats each tick value when `showValue` is on. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scale element. |
| `children` | `Snippet<[{ value, index }]>` | `—` | Custom tick content, rendered in place of the numeric label. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes merged last. |
