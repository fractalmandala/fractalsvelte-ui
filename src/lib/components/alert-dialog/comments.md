# alert-dialog comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## AlertDialogAction.svelte

- Button-styled confirmation action inside the footer (`variant` defaults to `'primary'`; pairs with `variant="danger"` or `tone="danger"` for destructive actions). Mirrors Bits UI `AlertDialog.Action` by invoking the consumer's `onclick` without auto-closing, so async or controlled confirmation flows can close explicitly via `bind:open` or `controller.close()`.

## AlertDialogBody.svelte

- `gap`: Vertical gap between scrollable body blocks. @default 'gap-sm'
- `class`: Additional Fractalstyler classes merged last.

## AlertDialogCancel.svelte

- Button-styled cancel control inside the footer (`variant` defaults to `'outline'`). Receives initial focus cleanly for safe confirmation dialogs.

## AlertDialogContent.svelte

- `surface`: Surface recipe for the modal container. @default 'elevated'
- `shape`: Corner radius preset. @default 'modern'
- `pad`: Internal padding step. @default 'pad-lg'
- `width`: Maximum width rung (`width-*`) mapped to Fractalstyler `width-*` / `wfull` classes. @default 'width-sm'
- `gap`: Vertical gap between header, body, and footer. @default 'gap-bs'
- Note: Unlike `Dialog.Content`, `AlertDialog.Content` relies on Bits UI's built-in non-dismissible backdrop policy so clicking the overlay does not close destructive prompts accidentally.

## AlertDialogDescription.svelte

- `textSize`: Text size override.
- `textColor`: Text color token. @default 'text-secondary'

## AlertDialogFooter.svelte

- `gap`: Gap between footer action and cancel buttons. @default 'gap-sm'

## AlertDialogHeader.svelte

- `gap`: Vertical gap between title and description. @default 'gap-sm'

## AlertDialogOverlay.svelte

- Renders the fixed backdrop scrim (`bg-scrim backdrop-blur`) behind `AlertDialog.Content`.

## AlertDialogPortal.svelte

- Teleports overlay and content into the portal root via `BitsAlertDialog.Portal`.

## AlertDialogRoot.svelte

- `open`: Bindable controlled open state.
- `controller`: Optional imperative controller created via `createAlertDialogController()`.

## AlertDialogTitle.svelte

- `textSize`: Text size override.
- `textColor`: Text color token. @default 'text-primary'

## AlertDialogTrigger.svelte

- Button-styled trigger (`variant` defaults to `'outline'`) opening the alert dialog.
