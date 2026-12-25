# Waveform API

## Waveform.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `peaks` | `number[]` | `DEFAULT_PEAKS` | Amplitude samples in `0..1`, one per bar, used in `static` mode. |
| `progress` | `number` | `0` | Bindable played amount `0..100`; drives the played/unplayed colour split and `Waveform.Time`. |
| `duration` | `number \| undefined` | `—` | Total seconds, used by `Waveform.Time` to format readouts. |
| `mode` | `static \| live` | `static` | `static` quantises `peaks` to the height rungs; `live` renders equal bars that pulse. |
| `bars` | `number` | `32` | Number of bars rendered in `live` mode. |
| `anim` | `wave \| stretch \| none` | `stretch` | Pulse keyframe for `live` bars, mapped to `anim-wave \| anim-stretch \| none`. |
| `barWidth` | `number` | `4` | Bar thickness in px, applied through the `cssSize` attachment (`--size`), never `style=`. |
| `gap` | `"" \| gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Horizontal spacing between bars. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Played-bar colour; defaults to `bg-theme` when unset. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius of each bar. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the bars row. |
| `interactive` | `boolean` | `true` | Enables click/arrow-key seeking, turning the row into a `role="slider"`. |
| `onSeek` | `(progress: number) => void` | `—` | Called after the user seeks, with the new `0..100` progress. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the outer wrapper. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the wrapper. |
| `children` | `Snippet \| undefined` | `—` | Custom body; when omitted renders a default `Waveform.Bars`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Waveform.Bars

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the bars row; read from `Waveform.Root` when nested. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the bars row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Waveform.Time

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `layout` | `both \| elapsed \| remaining \| total` | `both` | Which timestamp(s) to render from the shared progress and duration. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font size of the readout. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the readout. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
