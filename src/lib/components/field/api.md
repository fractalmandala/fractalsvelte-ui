# Field API

## Field.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `Gap` | `gap-xs` | Vertical spacing between label, control, and helper text. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the field wrapper. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Label, input, description, and error parts. |

## Field.Description

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `TextSize` | `text-xs` | Helper text font size. |
| `textColor` | `TextColor` | `text-muted` | Helper text color. |
| `ref` | `HTMLParagraphElement \| null` | `null` | Bindable reference to the paragraph. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Helper copy. |

## Field.Error

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `TextSize` | `text-xs` | Error message font size. |
| `ref` | `HTMLParagraphElement \| null` | `null` | Bindable reference to the error paragraph. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Error text. |
