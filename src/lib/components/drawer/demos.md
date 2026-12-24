# Drawer demos

Every entry is one `PreviewStage` on `/components/drawer`, tagged `demo="<id>"`.

- `sides` — the same sheet anchored to start, end, top, and bottom edges.
- `sizes` — width rungs for side drawers and height rungs for top and bottom sheets.
- `scrolling` — pinned header and footer around a scrollable body.
- `persistent` — dismissal guard blocking Escape and backdrop clicks via `dismissible={false}` and `onDismissAttempt`.
- `controller` — imperative `createDrawerController()` opening a detail sheet with a payload.
