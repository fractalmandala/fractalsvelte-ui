# TextShimmer API

## TextShimmer.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | The status line. Keep it short: the band sweeps the width of the label box. |
| `as` | `span \| p \| div \| h2 \| h3 \| h4` | `span` | Tag rendered for the wrapper. |
| `active` | `boolean` | `true` | While true the sweep band exists and runs; while false the label sits still and `data-state` is `idle`. |
| `live` | `boolean` | `false` | Puts `role="status"` on the wrapper so a changed label is announced politely. |
| `bandLayer` | `above \| behind` | `above` | Whether the gradient band paints over the glyphs or under them; mapped to `z-raised` on the two layers. |
| `id` | `string \| undefined` | `—` | Forwarded to the wrapper element. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the wrapper. |
| `children` | `Snippet \| undefined` | `—` | Custom content to sweep over instead of `TextShimmer.Label`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## TextShimmer.Label

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | The copy rendered as one real text node, so selection and the accessible name stay intact. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-secondary` | Resting colour of the label; the sweep adds the highlight on top of it. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the label span. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## TextShimmer.Sweep

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean \| undefined` | `—` | Overrides the `active` state inherited from `TextShimmer.Root`; the band is unmounted when it resolves to false. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the band element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |
