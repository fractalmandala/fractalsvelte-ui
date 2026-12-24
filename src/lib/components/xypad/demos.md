# XYPad demos

Every entry is one `PreviewStage` on `/components/xypad`, tagged `demo="<id>"`.

- `basic` — free-drag pad with crosshair, point, live readout and arrow-key stepping.
- `grid-snapping` — a 4 x 4 division grid that also snaps the released point.
- `origins` — the same position drawn with a bottom and a top `yOrigin`.
- `sizes` — the six edge-length presets plus an explicit pixel length.
- `tones` — all five status tones on the point fill.
- `composed-parts` — pad surface rebuilt from `XYPad.Grid`, `.Crosshair`, `.Thumb` and `.Readout`.
- `disabled` — interactive pad alongside a locked, non-focusable pad.
