# RangeCalendar API

## RangeCalendar.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateRange` | `{ start: undefined, end: undefined }` | Bindable selected range with start and end dates. |
| `onValueChange` | `(value: DateRange) => void` | — | Called when the completed range changes. |
| `placeholder` | `DateValue` | `today` | Bindable date controlling which month is in view when no value is set. |
| `onPlaceholderChange` | `(value: DateValue) => void` | — | Called when the visible month or placeholder changes. |
| `preventDeselect` | `true \| false` | `false` | Stops a selected date from being deselected by clicking it again. |
| `minValue` | `DateValue` | — | Earliest date that can be selected. |
| `maxValue` | `DateValue` | — | Latest date that can be selected. |
| `disabled` | `true \| false` | `false` | Disables focus and selection for the whole calendar. |
| `pagedNavigation` | `true \| false` | `false` | Moves every visible month at once when using next and previous. |
| `weekStartsOn` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | Day the week starts on, where 0 is Sunday. |
| `weekdayFormat` | `long \| short \| narrow` | `narrow` | Format of the weekday column headings. |
| `isDateDisabled` | `(date: DateValue) => boolean` | — | Returns true for dates that cannot be focused or selected. |
| `isDateUnavailable` | `(date: DateValue) => boolean` | — | Returns true for dates that stay selectable but mark the value invalid. |
| `fixedWeeks` | `true \| false` | `false` | Always renders six weeks per month for a stable height. |
| `numberOfMonths` | `number` | `1` | How many months are visible side by side. |
| `calendarLabel` | `string` | `Event` | Accessible label read by screen readers; the month and year are appended. |
| `locale` | `string` | `en` | Locale used for month names, weekday names and week layout. |
| `readonly` | `true \| false` | `false` | Allows navigation but blocks changing the selection. |
| `disableDaysOutsideMonth` | `true \| false` | `true` | Prevents selecting filler days from neighbouring months. |
| `monthFormat` | `long \| short \| narrow \| numeric \| 2-digit \| (month: number) => string` | `long` | Format of month names in the heading and month select. |
| `yearFormat` | `numeric \| 2-digit \| (year: number) => string` | `numeric` | Format of years in the heading and year select. |
| `minDays` | `number` | — | Minimum number of days a range must span. |
| `maxDays` | `number` | — | Maximum number of days a range may span. |
| `excludeDisabled` | `true \| false` | `false` | Clears the range when a disabled date falls inside it. |
| `onStartValueChange` | `(value: DateValue \| undefined) => void` | — | Called when only the start of the range changes. |
| `onEndValueChange` | `(value: DateValue \| undefined) => void` | — | Called when only the end of the range changes. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `elevated` | Surface fill, border and elevation of the panel. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the panel. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md` | Inner padding of the panel. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between header and month grids. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `wmax` | Optional width rung; defaults to the natural content width. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Header and month grids; receives { months, weekdays }. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom root element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## RangeCalendar.Header

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between navigation controls and heading. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Navigation buttons and heading. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## RangeCalendar.Heading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the heading. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Text colour of the heading. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Optional custom heading receiving the heading value. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom heading element. |

## RangeCalendar.PrevButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | — | Status colour overriding variant when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when iconOnly is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and text inside custom labels. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the button label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | — | Explicit text colour override. |
| `iconOnly` | `true \| false` | `false` | Forces compact square padding even when custom content is supplied. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Optional label replacing the default chevron-left icon. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom button element. |

## RangeCalendar.NextButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | — | Status colour overriding variant when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when iconOnly is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and text inside custom labels. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the button label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | — | Explicit text colour override. |
| `iconOnly` | `true \| false` | `false` | Forces compact square padding even when custom content is supplied. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Optional label replacing the default chevron-right icon. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom button element. |

## RangeCalendar.MonthSelect

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `months` | `number[]` | `[1..12]` | Month numbers offered in the select. |
| `monthFormat` | `long \| short \| narrow \| numeric \| 2-digit \| (month: number) => string` | `long` | Format of the month option labels. |
| `disabled` | `true \| false` | `false` | Disables the month select. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the select. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the select. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Optional custom options. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom select element. |

## RangeCalendar.YearSelect

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `years` | `number[]` | `last 100 years` | Years offered in the select. |
| `yearFormat` | `numeric \| 2-digit \| (year: number) => string` | `numeric` | Format of the year option labels. |
| `disabled` | `true \| false` | `false` | Disables the year select. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the select. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the select. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Optional custom options. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom select element. |

## RangeCalendar.Grid

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Grid head and grid body for one month. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## RangeCalendar.GridHead

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | The weekday heading row. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## RangeCalendar.HeadCell

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Weekday label. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## RangeCalendar.GridBody

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | The week rows for one month. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## RangeCalendar.GridRow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Head cells or day cells for one week. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## RangeCalendar.Cell

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `date` | `DateValue` | `required` | Date this table cell represents. |
| `month` | `DateValue` | `required` | Month the cell is rendered in. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Usually a Day. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom cell element. |

## RangeCalendar.Day

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height and width step of the day square. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the day. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Optional custom day content; defaults to the day number. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom day element. |
