# combobox comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## ComboboxArrow.svelte

- Passes `{child} {children}` self-closing to `BitsCombobox.Arrow` so Bits UI renders its default arrow SVG whenever custom arrow markup is omitted.

## ComboboxInput.svelte

- Editable filter input with `size` (`'h-lg'`) and `shape` (`'modern'`) tokens mapped directly onto `BitsCombobox.Input`.

## ComboboxRoot.svelte

- Supports Bits UI's discriminated `type: 'single' | 'multiple'` union with bindable `value` and `open` states plus optional `inputValue` synchronization.

## ComboboxTrigger.svelte

- Toggle button (`variant` defaults to `'outline'`) paired beside `Combobox.Input` with a default `luChevronsUpDown` icon fallback.
- Inner listbox parts (`Portal`, `Content`, `Viewport`, `Group`, `GroupHeading`, `Item`, `ScrollUpButton`, `ScrollDownButton`) are shared from `src/lib/internal/listbox/`.
