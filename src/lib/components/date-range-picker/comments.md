# date-range-picker comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## DateRangePickerRoot.svelte

- Wraps Bits UI's DateRangePicker root with bindable `value`, `placeholder` and `open`.
- Reuses RangeCalendar cell and day, DateRangeField input and label, and the shared popover parts from `src/lib/internal/`.

## DateRangePickerTrigger.svelte

- Outline icon button showing `luCalendar` unless custom children are passed.
