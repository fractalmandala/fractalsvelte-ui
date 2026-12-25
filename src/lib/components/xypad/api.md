# XYPad API

## XYPad.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `{ x, y }` (0–1 per axis) | `{ x: 0.5, y: 0.5 }` | Bindable two-axis position; both axes are normalized fractions of the pad, never pixels. |
| `step` | `number` | `0.05` | Normalized increment applied by the arrow keys. |
| `divisions` | `number` | `0` | Grid cells per axis. Above zero it also draws the hairline grid and snaps pointer input to `1 / divisions`. |
| `size` | `xs \| sm \| md \| bs \| lg \| xl \| number` | `md` | Edge length preset (or an explicit pixel length) written to `--size` for `.sized`; the pad stays square. |
| `yOrigin` | `bottom \| top` | `bottom` | Which edge `y = 1` sits on. `bottom` is the graph and audio convention, `top` matches screen coordinates. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Tone re-pointing `--theme-color` for the thumb and any nested parts. |
| `label` | `string` | `—` | Text rendered above the pad and reused as the control's accessible name. |
| `showValue` | `true \| false` | `true` | Renders the `XYPad.Readout` row under the pad. |
| `disabled` | `true \| false` | `false` | Blocks pointer and keyboard adjustment, removes the pad from the tab order, dims the surface. |
| `formatValue` | `(value: { x, y }) => string` | `x%, y%` | Formats the readout text and `aria-valuetext`. |
| `onValueChange` | `(value: { x, y }) => void` | `—` | Called continuously while the point moves during a drag. |
| `onValueCommit` | `(value: { x, y }) => void` | `—` | Called once when a drag releases or a keyboard adjustment lands. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the outer wrapper element. |
| `children` | `Snippet` | `—` | Custom pad surface replacing the default grid, crosshair and thumb parts. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the wrapper. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## XYPad.Grid

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `divisions` | `number` | `—` | Overrides the inherited `divisions` count for this grid. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the grid layer. |
| `children` | `Snippet<[{ divisions }]>` | `—` | Custom grid markup, receiving the resolved division count. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## XYPad.Crosshair

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Tone applied to the crosshair layer for descendants that read `--theme-color`. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the crosshair layer. |
| `children` | `Snippet<[{ x, y }]>` | `—` | Custom hairline markup, receiving the measured pixel coordinates of the point. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## XYPad.Thumb

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `diameter` | `number` | `18` | Edge length of the point in pixels, fed to `--iw` and `--ih`. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Overrides the inherited tone of the point fill. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the indicator element. |
| `children` | `Snippet<[{ dragging, diameter }]>` | `—` | Content placed inside the point, e.g. a glyph or axis badge. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## XYPad.Readout

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Tone re-pointing `--theme-color` for readout descendants. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the readout row. |
| `children` | `Snippet<[{ x, y, text }]>` | `—` | Custom readout markup, receiving both raw axes and the formatted text. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
