# dialog comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## DialogBody.svelte

- `gap`: Vertical gap between body blocks. @default 'gap-sm'
- `class`: Additional Fractalstyler classes merged last.
- `children`: Body contents.

## DialogContent.svelte

- `surface`: Surface recipe for the modal container. @default 'elevated'
- `shape`: Corner radius preset. @default 'modern'
- `pad`: Internal padding step. @default 'pad-lg'
- `width`: Maximum width rung (`width-*`) mapped to Fractalstyler `width-*` / `wfull` classes. @default 'width-md'
- `gap`: Vertical gap between header, body, and footer. @default 'gap-bs'
- `dismissible`: Whether Escape or outside click can dismiss the dialog. @default true
- `onDismissAttempt`: Fired when dismissal is attempted while dismissible is false.
- `class`: Additional Fractalstyler classes merged last.

## DialogDescription.svelte

- `textSize`: Text size override.
- `textColor`: Text color token. @default 'text-secondary'
- `class`: Additional Fractalstyler classes merged last.

## DialogFooter.svelte

- `gap`: Gap between action buttons. @default 'gap-sm'
- `class`: Additional Fractalstyler classes merged last.
- `children`: Footer action contents.

## DialogHeader.svelte

- `gap`: Vertical gap between title and description. @default 'gap-sm'
- `class`: Additional Fractalstyler classes merged last.
- `children`: Header contents.

## DialogOverlay.svelte

- `class`: Additional Fractalstyler classes merged last.

## DialogRoot.svelte

- `open`: Controlled open state of the dialog.
- `controller`: Optional imperative controller created via createDialogController().

## DialogTitle.svelte

- `textSize`: Text size override.
- `textColor`: Text color token. @default 'text-primary'
- `class`: Additional Fractalstyler classes merged last.
