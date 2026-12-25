# DateRangeField API

## DateRangeField.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateRange` | `{ start: undefined, end: undefined }` | Bindable start and end dates of the range. |
| `onValueChange` | `(value: DateRange \| undefined) => void` | — | Called when the completed range changes. |
| `placeholder` | `DateValue` | `today` | Bindable date that sets the format and starting point when the field is empty. |
| `onPlaceholderChange` | `(value: DateValue \| undefined) => void` | — | Called when the placeholder changes. |
| `validate` | `(value) => string \| string[] \| void` | — | Returns validation messages when the value is invalid. |
| `onInvalid` | `(reason, msg) => void` | — | Called when the value becomes invalid. |
| `minValue` | `DateValue` | — | Earliest acceptable date; earlier values mark the field invalid. |
| `maxValue` | `DateValue` | — | Latest acceptable date; later values mark the field invalid. |
| `disabled` | `true \| false` | `false` | Disables every segment and the hidden input. |
| `readonly` | `true \| false` | `false` | Shows the value but blocks editing any segment. |
| `readonlySegments` | `SegmentPart[]` | `[]` | Segments that cannot be edited while the others stay editable. |
| `hourCycle` | `12 \| 24` | `locale default` | Clock format used for hour segments. |
| `locale` | `string` | `en` | Locale used for segment order and formatting. |
| `granularity` | `day \| hour \| minute \| second` | `day` | Smallest unit shown as a segment. |
| `hideTimeZone` | `true \| false` | `false` | Hides the time zone segment. |
| `required` | `true \| false` | `false` | Marks the hidden form input as required. |
| `errorMessageId` | `string` | — | Id of the element that holds the error message when invalid. |
| `onStartValueChange` | `(value: DateValue \| undefined) => void` | — | Called when only the start date changes. |
| `onEndValueChange` | `(value: DateValue \| undefined) => void` | — | Called when only the end date changes. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Space between label and inputs. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Label and start and end inputs. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom root element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## DateRangeField.Label

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Text colour of the label. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Label text. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom label element. |

## DateRangeField.Input

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `start \| end` | `required` | Whether this input edits the start or the end of the range. |
| `name` | `string` | — | Name of the hidden input used for form submission. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the segment group. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the segment group. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Segment renderer receiving the list of segments. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom input element. |

## DateRangeField.Segment

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `part` | `SegmentPart` | `required` | Which unit of the value this segment edits. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Segment text. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom segment element. |
