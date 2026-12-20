# Dialog demos

Every entry is one `PreviewStage` on `/components/dialog`, tagged `demo="<id>"`.

- `surfaces` — elevated, overlayed, paneled, and glass modal surfaces.
- `shapes-and-widths` — every container corner shape (`rect` to `curved`) and width rung (`width-xs` to `width-lg`, including `width-bs`).
- `dismissal-guard` — unsaved-changes guard blocking Escape and backdrop clicks via `dismissible={false}` and `onDismissAttempt`.
- `nested` — confirmation dialog opened on top of an existing parent dialog.
- `controller` — imperative `createDialogController()` opening, passing payload, and returning a typed outcome.
