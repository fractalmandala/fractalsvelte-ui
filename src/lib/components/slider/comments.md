# slider comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## context.ts

- `SliderContextValue`: Shares parent `tone` and `orientation` signals from `SliderRoot` to `SliderRange`.

## SliderRoot.svelte

- `value`: Bindable scalar (`type="single"`) or array (`type="multiple"`) numeric value.
- `orientation`: Direction of the slider track and keyboard controls. @default 'horizontal'
- `tone`: Status tone propagated to the filled range bar.
- `children`: Optional snippet receiving `{ thumbItems, tickItems, thumbs, ticks }`; when omitted, a default track, range fill, and thumb controls are rendered.
- `class`: Additional Fractalstyler classes merged last.

## SliderRange.svelte

- `tone`: Optional status tone override for the active range bar.
- `class`: Additional Fractalstyler classes merged last.

## SliderThumb.svelte

- `index`: Zero-based index of the thumb within `thumbItems`.
- `size`: Height and diameter step of the thumb handle. @default 'h-md'
- `shape`: Corner radius preset of the thumb handle. @default 'round'
- `class`: Additional Fractalstyler classes merged last.

## SliderTick.svelte

- `index`: Zero-based index of the step tick mark.
- `class`: Additional Fractalstyler classes merged last.

## SliderTickLabel.svelte

- `index`: Zero-based index of the labeled tick mark.
- `position`: Placement relative to the tick (`top | bottom` horizontal, `left | right` vertical).
- `class`: Additional Fractalstyler classes merged last.

## SliderThumbLabel.svelte

- `index`: Zero-based index of the thumb whose live value label is positioned.
- `position`: Placement relative to the thumb (`top | bottom` horizontal, `left | right` vertical).
- `class`: Additional Fractalstyler classes merged last.
