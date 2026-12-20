# select comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## SelectRoot.svelte

- Supports Bits UI's discriminated `type: 'single' | 'multiple'` union with bindable `value` and `open` states.

## SelectTrigger.svelte

- Button-styled select trigger (`variant` defaults to `'outline'`) showing a trailing `luChevronsUpDown` indicator unless `iconOnly` or a custom `child` snippet is passed.

## SelectValue.svelte

- Forwards `{child} {children}` self-closing to `BitsSelect.Value` so Bits UI's built-in single-label and multi-value summary fallback works whenever no custom `children` snippet is supplied.
- Inner listbox parts (`Portal`, `Content`, `Viewport`, `Group`, `GroupHeading`, `Item`, `ScrollUpButton`, `ScrollDownButton`) are shared from `src/lib/internal/listbox/`.
