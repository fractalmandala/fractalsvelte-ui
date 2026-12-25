# PhoneInput API

## PhoneInput.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` (E.164) | `—` | Bindable canonical number, e.g. `"+14155550123"`; empty while no valid dialable digits. Uncontrolled when not bound. |
| `defaultValue` | `string` | `''` | Initial number; accepts E.164, `00`-international, or a bare national string scoped to the initial country. |
| `onValueChange` | `(value: string, details: PhoneInputDetails) => void` | `—` | Fired after every committed edit with the E.164 value and the parsed country, formatted national string, and status. |
| `country` | `string` (ISO 3166-1 alpha-2) | `—` | Bindable selected country code. Bound, the parent owns selection; unbound, the picker drives internal state. |
| `defaultCountry` | `string` (ISO) | `'US'` | Fallback country when `value` carries no dial prefix and `country` is not bound. |
| `onCountryChange` | `(iso: string) => void` | `—` | Fired when the picker or an international prefix changes the country. |
| `countries` | `string[]` (ISO codes) | all 46 | Restricts the picker pool; unknown codes are dropped. An international paste outside the pool is ignored. |
| `preferredCountries` | `string[]` (ISO codes) | `['US', 'GB', 'IN']` | Codes shown in a "Suggested" section above the alphabetical list; hidden if none intersect `countries`. |
| `label` | `string` | `—` | Visible label bound to the input; also used as the input's `aria-label` when `hideLabel` is set. |
| `hideLabel` | `boolean` | `false` | Visually hides the label with `sr-only` while keeping it accessible. |
| `description` | `string` | `—` | Helper text rendered through `Field.Description` and wired via `aria-describedby`. |
| `error` | `string` | `—` | External error message; overrides the built-in length hint while displayed. |
| `validate` | `boolean` | `true` | Shows the built-in "uses N digits" message once the field is blurred and the number is incomplete or too long. |
| `placeholder` | `string` | `—` | Overrides the auto placeholder, which is the selected country's example number formatted nationally. |
| `disabled` | `boolean` | `false` | Disables the input and the country trigger. |
| `required` | `boolean` | `false` | Marks the visible `<input type="tel">` required for native form validation. |
| `name` | `string` | `—` | When set, a hidden input submits the E.164 value with the form (the tel input stays nameless so formatted text never leaks). |
| `size` | `Size` | `h-lg` | Height rung of the field via `data-size`. |
| `shape` | `ControlShape` | `mincurved` | Corner radius of the field via `data-shape`. |
| `surface` | `InlineSurface` | `—` | Optional surface override on the field wrapper. |
| `textSize` | `TextSize` | `text-sm` | Font size step for the label, input, and helper text. |
| `textColor` | `TextColor` | `text-primary` | Input text color class. |
| `onBlur` | `(event: FocusEvent) => void` | `—` | Blur callback on the tel input; runs after the touched/validation state updates. |
| `ref` | `HTMLInputElement \| null` | `null` | Bindable reference to the visible tel input. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the tel input. |
| `fieldClass` | `ClassValue` | `—` | Extra Fractalstyler classes on the framed field row. |
| `wrapperClass` | `ClassValue` | `—` | Extra Fractalstyler classes on the outer stack (label + field + picker + hint). |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<input>`. |
