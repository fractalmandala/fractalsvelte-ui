# NumberField API

## NumberField.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` | `—` | Bindable numeric value; `null` renders an empty field. Uncontrolled when not bound. |
| `defaultValue` | `number \| null` | `null` | Initial value used when `value` is not bound. |
| `min` | `number` | `-Infinity` | Lower bound; typed or stepped values below it clamp up to it. Also anchors the step grid. |
| `max` | `number` | `Infinity` | Upper bound; typed or stepped values above it clamp down to it. |
| `step` | `number` | `1` | Increment per press or arrow key. Non-positive values fall back to `1`; its decimals set the default fraction digits. |
| `largeStep` | `number` | `step * 10` | Distance for PageUp/PageDown and Shift+Arrow keys. |
| `locale` | `string` (BCP 47) | `'en-US'` | Locale for `Intl.NumberFormat` display and for recognizing typed group/decimal separators. |
| `formatOptions` | `NumberFieldFormatOptions` | `—` | Overrides for `minimumFractionDigits`, `maximumFractionDigits`, and `useGrouping` on top of the step-derived precision. |
| `prefix` | `string \| ((value: number \| null) => string)` | `—` | Affix rendered before the digits inside the field, such as `"$"`. Function form re-renders with the value. |
| `suffix` | `string \| ((value: number \| null) => string)` | `—` | Affix rendered after the digits, such as `" seats"`. |
| `placeholder` | `string` | `—` | Placeholder shown while the value is empty. |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | Digit alignment inside the field (`ta-l`, `ta-c`, `ta-r`). |
| `disabled` | `boolean` | `false` | Disables the input and both step buttons. |
| `readonly` | `boolean` | `false` | Blocks stepping and typing while keeping the value visible and form-submitted. |
| `invalid` | `boolean` | `false` | Sets `aria-invalid="true"` and `data-invalid` on the field for external validation. |
| `required` | `boolean` | `false` | Marks the underlying `<input>` as required inside a native form. |
| `name` | `string` | `—` | When set, a hidden input submits the raw (unformatted) number with the form. |
| `id` | `string` | generated | Explicit id for the `<input>`; doubles as the step buttons' `aria-controls` target. |
| `size` | `Size` | `h-lg` | Height rung of the field via `data-size`. |
| `shape` | `ControlShape` | `mincurved` | Corner radius of the field via `data-shape`. |
| `surface` | `InlineSurface` | `—` | Optional surface override on the field wrapper. |
| `textSize` | `TextSize` | `text-sm` | Font size step inside the input and affixes. |
| `textColor` | `TextColor` | `text-primary` | Input text color class. |
| `onValueChange` | `(value: number \| null) => void` | `—` | Called after every committed clamped change. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the outer field wrapper. |
| `inputRef` | `HTMLInputElement \| null` | `null` | Bindable reference to the `<input>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the field wrapper. |
| `fieldClass` | `ClassValue` | `—` | Extra Fractalstyler classes on the field wrapper before `class`. |
| `children` | `Snippet<[NumberFieldState]>` | `—` | Custom layout override; defaults to Decrement, affixes, Input, Increment. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## NumberField.Input

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLInputElement \| null` | `null` | Bindable reference to this input element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the `<input>`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<input>`. |

## NumberField.Decrement

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Decrease'` | Accessible name of the button (`aria-label`). |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the `<button>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the button. |
| `children` | `Snippet` | `—` | Custom glyph; defaults to the lucide minus icon. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## NumberField.Increment

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Increase'` | Accessible name of the button (`aria-label`). |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the `<button>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the button. |
| `children` | `Snippet` | `—` | Custom glyph; defaults to the lucide plus icon. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |
