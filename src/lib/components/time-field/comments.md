# time-field comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## TimeFieldRoot.svelte

- Context-only wrapper around Bits UI's TimeField root with bindable `value` and `placeholder`; typed with the `TimeValue` union so Time, CalendarDateTime and ZonedDateTime values all work.
- Segment is shared from `src/lib/internal/date-time/`.
