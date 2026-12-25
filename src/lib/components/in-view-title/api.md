# InViewTitle API

## InViewTitle.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | The title copy to reveal. |
| `variant` | `word \| line \| blur \| tracking \| wipe` | `word` | How the title is segmented and which motion recipe each segment runs. |
| `as` | `h1 \| h2 \| h3 \| h4 \| p \| div` | `h2` | Tag rendered for the title. |
| `lines` | `string[] \| undefined` | `—` | Explicit line breaks for the `line` and `wipe` variants; falls back to splitting `text` on newlines. |
| `once` | `boolean` | `true` | Stay revealed after the first intersection. When false the title re-hides and replays on every entry and exit. |
| `threshold` | `number` (`0..1`) | `0.25` | Visibility ratio the IntersectionObserver needs before it reveals. |
| `stagger` | `number` (ms) | `80` | Per-segment offset written as `--stagger`, multiplied by the bare `--i` each segment carries. |
| `spring` | `gentle \| snappy \| bouncy \| stiff \| slow` | `slow` | Timing recipe via the matching `spring-*` class, read by both the reveal transition and the keyframe. |
| `id` | `string \| undefined` | `—` | Forwarded to the title element, e.g. for `aria-labelledby`. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the title element the observer watches. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the title element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## InViewTitle.Segment

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | The segment copy; a space is painted as a non-breaking space so the gap survives flex layout. |
| `index` | `number` | `0` | Running index written as the bare `--i` the stagger multiplies. |
| `inView` | `boolean \| undefined` | `—` | Overrides the revealed state inherited from `InViewTitle.Root`, so a hand-built sequence can be stepped from the outside. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the clip wrapper (the animated span is its child). |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the clip wrapper. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |
