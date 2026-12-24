# ThemeSwitch demos

Every entry is one `PreviewStage` on `/components/theme-switch`, tagged `demo="<id>"`.

- `cycle-toggle` — single button cycling light → dark → system with a live resolved-mode readout.
- `mode-group` — `ThemeSwitch.Group` radiogroup of the three ordered options with arrow-key roving.
- `compact-set` — restricted `['light', 'dark']` order, icon-only options and a vertical group.
- `persist-sync` — `restore`, `persist` and `onModeChange` against the real `localStorage` key, plus the cross-tab sync contract.
