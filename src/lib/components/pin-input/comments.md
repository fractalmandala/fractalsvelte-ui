# pin-input comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## context.ts

- Shares `size` and `shape` from `PinInput.Root` to `PinInput.Cell` instances.

## PinInputCell.svelte

- Renders an individual monospace PIN digit box (`square`, `data-shape`, `border-strong bg-surface` when active, animated caret indicator while awaiting input).

## PinInputRoot.svelte

- Wraps `BitsPinInput.Root` with sensible defaults (`maxlength = 6`, `size = 'h-xl'`, `shape = 'modern'`, `gap = 'gap-sm'`, `inputmode = 'numeric'`, `textalign = 'center'`) and auto-renders `PinInput.Cell` items unless a custom `children` snippet is passed.
