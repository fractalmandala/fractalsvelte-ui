# InlineEdit demos

Every entry is one `PreviewStage` on `/components/inline-edit`, tagged `demo="<id>"`.

- `title` — click, Enter or F2 opens the field; Enter or blur commits, Escape cancels, and the Actions row mirrors both.
- `async` — promise-backed save with the pending state blocking re-entry and a rejected save rolling the value back.
- `validate` — a validator that holds the field open, marks it `aria-invalid` and reports through `InlineEdit.Message`.
- `multiline` — `Textarea.Root` editing where Shift+Enter breaks a line, plus an `editable={false}` read-only face.
