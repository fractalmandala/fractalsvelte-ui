# TextMorph API

## TextMorph.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | The label. Changing it morphs the letters in place: segments whose character and position are unchanged keep their DOM node, changed ones replay the entrance. |
| `as` | `span \| div \| p \| strong \| h1 \| h2 \| h3` | `span` | Tag rendered for the label. |
| `unit` | `char \| word` | `char` | Granularity of the morph segments; `word` keeps whole words intact and emits space segments for gaps. |
| `stagger` | `number` (ms) | `60` | Per-segment delay written as `--stagger`, consumed by `anim-in`; the segment index arrives as `--i`. |
| `enter` | `scale \| fade \| up \| down \| left \| right \| blur \| edge-top \| edge-right \| edge-bottom \| edge-left` | `scale` | Entrance origin, mapped onto the matching `enter-*` class that `anim-in` reads. |
| `spring` | `gentle \| snappy \| bouncy \| stiff \| slow` | `gentle` | Timing recipe via the matching `spring-*` class, which sets `--spring` and `--spring-ms` that `anim-in` consumes. |
| `animated` | `boolean` | `true` | When false no motion class is applied, so the label swaps instantly (static fallback). |
| `id` | `string \| undefined` | `—` | Forwarded to the label element, e.g. for `aria-labelledby`. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered label element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the label element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## TextMorph.Segment

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | The segment contents; a single space is painted as a non-breaking space so the gap survives flex layout. |
| `index` | `number` | `0` | Position in the label, written as the bare `--i` number the stagger multiplies. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the segment span. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |
