# range-calendar comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## RangeCalendarRoot.svelte

- Wraps Bits UI's RangeCalendar root with bindable `value` and `placeholder`; surface, shape, pad, gap and width style the panel.
- Forwards `{child} {children}` self-closing so the `{ months, weekdays }` snippet arguments reach the caller.
- Shares every part except `Cell` and `Day` with Calendar from `src/lib/internal/calendar/`.
