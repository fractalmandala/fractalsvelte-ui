# DateRangePicker API

## DateRangePicker.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateRange` | `{ start: undefined, end: undefined }` | Bindable selected range. |
| `onValueChange` | `(value: DateRange) => void` | — | Called when the completed range changes. |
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
| `open` | `true \| false` | `false` | Bindable open state of the calendar popover. |
| `onOpenChange` | `(open: boolean) => void` | — | Called when the popover opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | — | Called after the open or close animation finishes. |
| `isDateUnavailable` | `(date: DateValue) => boolean` | — | Returns true for dates that stay selectable but mark the value invalid. |
| `isDateDisabled` | `(date: DateValue) => boolean` | — | Returns true for dates that cannot be selected. |
| `pagedNavigation` | `true \| false` | `false` | Moves every visible month at once. |
| `weekStartsOn` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | Day the week starts on, where 0 is Sunday. |
| `weekdayFormat` | `long \| short \| narrow` | `narrow` | Format of the weekday column headings. |
| `fixedWeeks` | `true \| false` | `false` | Always renders six weeks per month. |
| `numberOfMonths` | `number` | `1` | How many months are visible side by side. |
| `calendarLabel` | `string` | `Event` | Accessible label read by screen readers. |
| `disableDaysOutsideMonth` | `true \| false` | `true` | Prevents selecting filler days from neighbouring months. |
| `preventDeselect` | `true \| false` | `false` | Stops a selected date from being deselected by clicking it again. |
| `monthFormat` | `long \| short \| narrow \| numeric \| 2-digit \| (month: number) => string` | `long` | Format of month names. |
| `yearFormat` | `numeric \| 2-digit \| (year: number) => string` | `numeric` | Format of years. |
| `minDays` | `number` | — | Minimum number of days a range must span. |
| `maxDays` | `number` | — | Maximum number of days a range may span. |
| `excludeDisabled` | `true \| false` | `false` | Clears the range when a disabled date falls inside it. |
| `onStartValueChange` | `(value: DateValue \| undefined) => void` | — | Called when only the start of the range changes. |
| `onEndValueChange` | `(value: DateValue \| undefined) => void` | — | Called when only the end of the range changes. |
| `closeOnRangeSelect` | `true \| false` | `true` | Closes the popover after a full range is picked. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Space between label and inputs. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Label, start and end inputs, trigger and content. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom root element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## DateRangePicker.Label

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Text colour of the label. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Label text. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom label element. |

## DateRangePicker.Input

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

## DateRangePicker.Segment

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `part` | `SegmentPart` | `required` | Which unit of the value this segment edits. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Segment text. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom segment element. |

## DateRangePicker.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | — | Status colour overriding variant when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when iconOnly is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and text inside custom labels. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the button label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | — | Explicit text colour override. |
| `iconOnly` | `true \| false` | `false` | Forces compact square padding even when custom content is supplied. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Optional label replacing the default calendar icon. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom button element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## DateRangePicker.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target element or selector where the popover mounts. |
| `disabled` | `true \| false` | `false` | Renders inline instead of in a portal when true. |
| `children` | `Snippet` | — | The Content element. |

## DateRangePicker.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Surface fill, border and elevation of the popover. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the popover. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md` | Inner padding of the popover. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | — | Optional width rung; defaults to the natural calendar width. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between popover children. |
| `side` | `top \| right \| bottom \| left` | `bottom` | Preferred placement side relative to the trigger. |
| `sideOffset` | `number` | `8` | Distance in pixels between trigger and popover. |
| `align` | `start \| center \| end` | `start` | Cross-axis alignment relative to the trigger. |
| `forceMount` | `true \| false` | `false` | Keeps the popover mounted when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | The calendar. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom floating element. |

## DateRangePicker.Arrow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-inverse` | Fill colour of the arrow. |
| `width` | `number` | `12` | Arrow width in pixels. |
| `height` | `number` | `6` | Arrow height in pixels. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Optional custom arrow. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom arrow element. |

## DateRangePicker.Close

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill and border style of the button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | — | Height step of the button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | — | Corner radius preset of the button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | — | Status colour overriding variant when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when iconOnly is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and text inside custom labels. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the button label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | — | Explicit text colour override. |
| `iconOnly` | `true \| false` | `false` | Forces compact square padding even when custom content is supplied. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Button label. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom button element. |

## DateRangePicker.Calendar

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between header and month grids. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Header and month grids; receives { months, weekdays }. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## DateRangePicker.Header

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between navigation controls and heading. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Navigation buttons and heading. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## DateRangePicker.Heading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the heading. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Text colour of the heading. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Optional custom heading receiving the heading value. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom heading element. |

## DateRangePicker.PrevButton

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

## DateRangePicker.NextButton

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

## DateRangePicker.MonthSelect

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

## DateRangePicker.YearSelect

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

## DateRangePicker.Grid

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Grid head and grid body for one month. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## DateRangePicker.GridHead

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | The weekday heading row. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## DateRangePicker.HeadCell

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Weekday label. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## DateRangePicker.GridBody

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | The week rows for one month. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## DateRangePicker.GridRow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Head cells or day cells for one week. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet to render a custom element. |

## DateRangePicker.Cell

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `date` | `DateValue` | `required` | Date this table cell represents. |
| `month` | `DateValue` | `required` | Month the cell is rendered in. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Usually a Day. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom cell element. |

## DateRangePicker.Day

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height and width step of the day square. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the day. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Optional custom day content; defaults to the day number. |
| `child` | `Snippet<[{ props }]>` | — | Escape hatch snippet for a custom day element. |
