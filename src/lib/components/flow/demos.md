# Flow demos

Every entry is one `PreviewStage` on `/components/flow`, tagged `demo="<id>"`.

- `auto-placed` — three nodes in a two-column grid, edges resolved between node ids, and a live selection readout.
- `placed` — nodes given explicit `x` and `y` canvas coordinates, so the graph keeps an authored shape.
- `ports` — `Flow.Handle` ports with edges attached to handle ids, plus a dashed labelled edge and end caps.
- `viewport` — `Flow.Controls` cluster with zoom, fit and reset, drag-to-pan and multi-select with Cmd or Ctrl click.
