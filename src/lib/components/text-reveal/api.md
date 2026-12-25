# TextReveal API

## TextReveal.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | The copy to reveal; every `\n` starts a new line. With `children` it is still read by assistive tech as the block name. |
| `as` | `h1 \| h2 \| h3 \| h4 \| p \| div` | `h2` | Tag rendered for the block. |
| `unit` | `word \| char` | `word` | Segmentation inside each line; `char` never wraps mid-word and ignores `gap`. |
| `stagger` | `number` (ms) | `90` | Per-segment delay written as `--stagger`, consumed by `anim-in`; the running segment index arrives as `--i`. |
| `enter` | `edge-bottom \| edge-top \| up \| down \| left \| right \| scale \| fade \| blur` | `edge-bottom` | Where each segment comes from, via the matching `enter-*` class. `edge-*` is the masked rise out of the clip. |
| `spring` | `gentle \| snappy \| bouncy \| stiff \| slow` | `slow` | Duration and easing recipe via the matching `spring-*` class. |
| `clip` | `boolean` | `true` | Wraps each segment in `overflow-hidden` so it surfaces out of its own line box. Turn off for tight leading or heavy descenders. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| ''` | `gap-xs` | Space between word segments in `word` unit, taken from the gap ladder. |
| `id` | `string \| undefined` | `—` | Forwarded to the block element, e.g. for `aria-labelledby`. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered block element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the block element. |
| `children` | `Snippet \| undefined` | `—` | Custom body, usually hand-placed `TextReveal.Line` parts; replaces the automatic segmentation. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## TextReveal.Line

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | One line of copy, split into segments with the unit inherited from `TextReveal.Root`. |
| `offset` | `number` | `0` | Running segment index before this line, so the stagger continues across lines. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the line row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## TextReveal.Segment

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | The segment copy; a space is painted as a non-breaking space so the gap survives flex layout. |
| `index` | `number` | `0` | Running index written as the bare `--i` the stagger multiplies. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the clip wrapper (the animated span is its child). |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the clip wrapper. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |
