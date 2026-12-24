# Waveform demos

Each entry is one `PreviewStage` on `/components/waveform`, tagged `demo="<id>"`.

- `static` — an amplitude array rendered as bottom-aligned bars quantised to the height rungs.
- `live` — equal bars pulsing with the `anim-stretch` wave, each phased by its own `--i` index.
- `seek` — an interactive waveform with a bindable playhead, colour split, and a `Waveform.Time` readout.
- `tones` — several tones and shapes of the same peaks side by side.
