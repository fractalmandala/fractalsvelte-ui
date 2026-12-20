# internal comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## button-props.ts

- `variant`: Visual fill and border variant. @default 'primary'
- `size`: Control height step. @default 'h-lg'
- `shape`: Corner radius preset. @default 'modern'
- `tone`: Status tone override (replaces variant when set).
- `pad`: Internal padding step (defaults to inline px-md unless iconOnly).
- `gap`: Flex gap between children. @default 'gap-sm'
- `textSize`: Text size step. @default 'text-md'
- `textColor`: Explicit text color override.
- `iconOnly`: Renders a square icon button with zero horizontal padding. @default false
- `pending`: Controlled pending state. @default false
- `class`: Additional Fractalstyler classes merged last.

## size-var.svelte.ts

- `cssSize`: Svelte attachment that sets the `--size` custom property on the host element for `.sized` elements without inline `style=` markup.

## tone-classes.ts

- `TONE_BG_CLASS`: Static map from canonical `Tone` tokens to Fractalstyler `bg-*` classes (`neutral` maps to `bg-button` because `--neutral` is unset in Fractalstyler).
- `TONE_TEXT_CLASS`: Static map from canonical `Tone` tokens to Fractalstyler `text-*` classes (`neutral` maps to `text-primary` because `--neutral` is unset in Fractalstyler).

## menu/* (Shared Menu Primitives)

- `MenuPortal.svelte`, `MenuSub.svelte`, `MenuGroup.svelte`, `MenuGroupHeading.svelte`, `MenuItem.svelte`, `MenuCheckboxGroup.svelte`, `MenuCheckboxItem.svelte`, `MenuRadioGroup.svelte`, `MenuRadioItem.svelte`, `MenuSeparator.svelte`, `MenuSubTrigger.svelte`, `MenuSubContent.svelte`, `MenuArrow.svelte`: Shared internal wrappers around Bits UI's common menu context primitives re-exported by `DropdownMenu`, `ContextMenu`, and `Menubar` so all three menu families share identical styling, checkmark/radio icons, arrow SVG pass-through, and submenu spacing without code duplication.

## listbox/* (Shared Select & Combobox Listbox Primitives)

- `ListboxPortal.svelte`, `ListboxContent.svelte`, `ListboxViewport.svelte`, `ListboxGroup.svelte`, `ListboxGroupHeading.svelte`, `ListboxItem.svelte`, `ListboxScrollUpButton.svelte`, `ListboxScrollDownButton.svelte`: Shared internal wrappers around Bits UI's common select/combobox listbox context primitives re-exported by `Select` and `Combobox` so both dropdown controls share identical floating surfaces, scrollbars, checkmark indicators, and group headings.

## calendar/* (Shared Calendar Primitives)

- `CalendarHeader`, `CalendarHeading`, `CalendarPrevButton`, `CalendarNextButton`, `CalendarMonthSelect`, `CalendarYearSelect`, `CalendarGrid`, `CalendarGridHead`, `CalendarHeadCell`, `CalendarGridBody`, `CalendarGridRow`, `CalendarCell`, `CalendarDay`, `RangeCalendarCell`, `RangeCalendarDay`: Shared wrappers re-exported by `Calendar`, `RangeCalendar`, `DatePicker` and `DateRangePicker`, matching Bits UI sharing the same calendar context across all four. Grids stay native `<table>` elements so weekday headings align above day cells.
- Self-closing `{child} {children}` forwarding keeps Bits UI's default day number and heading text when no children snippet is passed.

## date-time/* (Shared Date and Time Field Primitives)

- `DateFieldLabel`, `DateFieldInput`, `DateFieldSegment`, `DateRangeFieldLabel`, `DateRangeFieldInput`, `TimeFieldSegment`: Shared field wrappers re-exported by the date, date-range, time and time-range fields and both pickers.
- `DatePickerPortal`, `DatePickerContent`, `DatePickerArrow`, `DatePickerClose`: Popover-backed picker parts shared by `DatePicker` and `DateRangePicker`; `DatePickerContent` has no default width so one-month and two-month calendars size to their content.
