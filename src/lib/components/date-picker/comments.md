# date-picker comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## DatePickerRoot.svelte

- Context-only wrapper around Bits UI's DatePicker root with bindable `value`, `placeholder` and `open`; it renders no element.
- Reuses Calendar parts, DateField parts and the shared popover content, arrow, close and portal from `src/lib/internal/`.

## DatePickerTrigger.svelte

- Ghost icon button showing `luCalendar` unless custom children are passed; it sits inside the segment input.
