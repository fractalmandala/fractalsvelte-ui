# AppShell demos

Each entry is one `PreviewStage` on `/components/app-shell`, tagged `demo="<id>"`.

- `canonical` — header, left rail, main area and footer at full page height.
- `collapsible-rails` — `bind:sidebarOpen` driven by a header toggle, with `dismissable` Escape close.
- `dual-rails` — left navigation rail plus a right table-of-contents rail, clamped content width.
- `contained` — a `fit` shell inside a bounded panel, composed with `Header.Root` as the top strip.
