# RotaryDial API

## RotaryDial.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `0` | Bindable dial value; arrow keys, Page keys, dragging and `Home`/`End` all write the same number. |
| `min` | `number` | `0` | Value at the start of the swept arc. |
| `max` | `number` | `100` | Value at the end of the swept arc. |
| `step` | `number` | `1` | Snap increment for pointer and keyboard adjustments; decimals are preserved. |
| `sweep` | `number` | `270` | Arc width in degrees, clamped to `1–360`; drives both `--value` on the ring and hit-testing. |
| `startAngle` | `number` | `135` | Where the arc begins, in degrees clockwise from 12 o'clock; fed to `.ring` via `--rot`. |
| `size` | `xs \| sm \| md \| bs \| lg \| xl \| number` | `md` | Diameter preset (or an explicit pixel diameter) written to `--size` for `.sized`. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `—` | Overrides the text step inferred from `size`; `.ring` band thickness follows this font size. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status tone re-pointing `--theme-color` for the arc, the pointer and any nested parts. |
| `label` | `string` | `—` | Text rendered above the dial and reused as the control's accessible name. |
| `showValue` | `true \| false` | `true` | Renders the centred `RotaryDial.Readout` inside the dial face. |
| `drag` | `angle \| vertical` | `angle` | `angle` steers by pointer bearing from the centre, `vertical` by upward drag distance for fine trimming. |
| `disabled` | `true \| false` | `false` | Blocks pointer and keyboard adjustment, removes the control from the tab order, dims the surface. |
| `formatValue` | `(value: number) => string` | `String(value)` | Formats both the readout and `aria-valuetext`. |
| `onValueChange` | `(value: number) => void` | `—` | Called continuously while the value moves during a drag. |
| `onValueCommit` | `(value: number) => void` | `—` | Called once when a drag releases or a keyboard adjustment lands. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the outer wrapper element. |
| `children` | `Snippet` | `—` | Custom dial-face content replacing the default ring, pointer and readout parts. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the wrapper. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## RotaryDial.Ring

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Overrides the inherited tone for the swept arc gradient. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the ring element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## RotaryDial.Pointer

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Overrides the inherited tone for the knob head and needle. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the rotating pointer layer. |
| `children` | `Snippet<[{ dragging }]>` | `—` | Custom marker content replacing the default head, needle and spacer. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## RotaryDial.Readout

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Tone re-pointing `--theme-color` for readout descendants. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the centred readout layer. |
| `children` | `Snippet<[{ value, text }]>` | `—` | Custom face content, receiving the raw value and the formatted text. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
