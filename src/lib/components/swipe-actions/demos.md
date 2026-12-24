# SwipeActions demos

Every entry is one `PreviewStage` on `/components/swipe-actions`, tagged `demo="<id>"`.

- `trailing` — inbox rows with Archive and Delete trailing actions and a pointer-captured rubber-banded swipe.
- `both-sides` — leading Pin/Flag and trailing Delete on the same rows; opening one side snaps the other closed.
- `full-swipe` — fullSwipe releases past the reveal run the side's primary action instead of staying open.
- `keyboard` — no-swipe operation: Tab into a row, ArrowLeft/ArrowRight toggle reveal, Tab walks the buttons, Enter runs, Escape hides.
- `tones` — every action tone plus keepRow so the stay-open editing row never snaps back.
