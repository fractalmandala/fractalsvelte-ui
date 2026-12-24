# Toast demos

Every entry is one `PreviewStage` on `/components/toast`, tagged `demo="<id>"`.

- `tones` — one toast per tone fired from buttons, showing icon, colour, and the danger alert role.
- `queue` — imperative controller: push, cap at the limit, update-in-place turning a loading toast into success, and dismiss-all.
- `declarative` — `Toast.Item` children written directly in markup with `bind:open` and custom content.
- `pause-progress` — sticky-duration toasts with visible countdown bars that pause on hover and on focus within.
- `actions` — undo-style action toast, `keepsOpen` action, and non-dismissible pinned toast.
