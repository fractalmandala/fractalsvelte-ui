# calendar comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## CalendarRoot.svelte

- Supports Bits UI's discriminated `type: 'single' | 'multiple'` union with bindable `value` and `placeholder`; surface, shape, pad, gap and width style the panel.
- Forwards `{child} {children}` self-closing so the `{ months, weekdays }` snippet arguments reach the caller.
- Header, heading, buttons, selects, grid parts, cell and day are shared from `src/lib/internal/calendar/`.
