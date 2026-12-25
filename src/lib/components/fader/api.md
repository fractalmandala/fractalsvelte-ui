# Fader API

## Fader.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `50` | Bindable numeric value between `min` and `max`, snapped to `step`. |
| `min` | `number` | `0` | Lowest value reachable by pointer, keyboard, or binding. |
| `max` | `number` | `100` | Highest value reachable by pointer, keyboard, or binding. |
| `step` | `number` | `1` | Increment for arrow keys and pointer snapping; decimals are honoured. |
| `orientation` | `horizontal \| vertical` | `vertical` | Axis of the channel. Vertical faders get `cursor-ns-resize` and the flipped `track vertical` pair. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status tone applied to the root and inherited by `Fader.Fill`. |
| `size` | `h-sm \| h-md \| h-bs \| h-lg \| h-xl` | `h-lg` | Cap (thumb) size, also the inset used when `positioning` is `contain`. |
| `channel` | `h-xs \| h-sm \| h-md` | `h-xs` | Thickness of the default `Fader.Track` channel. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `curved` | Corner preset inherited by `Fader.Thumb`. |
| `marks` | `number` | `3` | Number of groove lines drawn inside the default cap. |
| `divisions` | `number` | `0` | Tick count for the auto-rendered `Fader.Scale`; `0` renders no scale. |
| `positioning` | `contain \| exact` | `contain` | `contain` keeps the cap inside the channel by insetting half its size; `exact` maps value fractions straight to channel length. |
| `label` | `string` | `—` | Accessible name, emitted as `aria-label` on the `role="slider"` root. |
| `disabled` | `true \| false` | `false` | Blocks pointer and keyboard input, dims the fader, and removes it from the tab order. |
| `onValueChange` | `(value: number) => void` | `—` | Fired on every snapped value change during a drag. |
| `onValueCommit` | `(value: number) => void` | `—` | Fired once when a pointer gesture or keyboard adjustment finishes. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the fader root. |
| `children` | `Snippet` | `—` | Custom content replacing the default `Track`/`Fill`/`Thumb`/`Scale` composition. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes merged last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Fader.Track

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `channel` | `h-xs \| h-sm \| h-md` | root `channel` | Overrides the channel thickness inherited from `Fader.Root`. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the channel element; registers it for pointer and length measurement. |
| `children` | `Snippet` | `—` | Content rendered inside the channel, typically `Fader.Fill` and `Fader.Thumb`. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes merged last. |

## Fader.Fill

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | root `tone` | Overrides the tone inherited from `Fader.Root` for the filled span. |
| `bipolar` | `true \| false` | `false` | Grows the fill outwards from the channel midpoint instead of from the origin. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the fill element. |
| `children` | `Snippet` | `—` | Optional content inside the filled span. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes merged last. |

## Fader.Thumb

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-sm \| h-md \| h-bs \| h-lg \| h-xl` | root `size` | Cap size; the registered `.thumb` keeps a square aspect ratio from this height. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | root `shape` | Corner preset for the cap, overriding the layered radius that `.thumb` ships with. |
| `marks` | `number` | root `marks` | Groove count for the default cap surface; ignored when `children` is supplied. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the cap element. |
| `children` | `Snippet<[{ dragging }]>` | `—` | Custom cap content; receives the live drag state. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes merged last. |

## Fader.Scale

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `divisions` | `number` | root `divisions` | Tick count along the channel, distributed evenly between `min` and `max`. |
| `showValue` | `true \| false` | `false` | Renders the formatted numeric label next to each tick. |
| `format` | `(value: number) => string` | `String` | Formats each tick value when `showValue` is on. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scale element. |
| `children` | `Snippet<[{ value, index }]>` | `—` | Custom tick content, rendered in place of the numeric label. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes merged last. |
