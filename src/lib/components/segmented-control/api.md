# Segmented Control API

## SegmentedControl.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `""` | Bindable value of the active segment; empty means nothing chosen. |
| `onValueChange` | `(value: string) => void` | `—` | Called with the new active value whenever the selection changes. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Track direction and the axis of arrow-key navigation. |
| `disabled` | `true \| false` | `false` | Disables every segment in the control. |
| `loop` | `true \| false` | `true` | Wraps arrow-key focus from the last segment back to the first. |
| `rovingFocus` | `true \| false` | `true` | Arrow keys (`true`) or Tab (`false`) move focus across segments. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Space between segments inside the track. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the toggle-group track element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the track. |
| `children` | `Snippet` | `—` | `SegmentedControl.Item` segments inside the track. |

## SegmentedControl.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `—` | Required unique value this segment sets on the root `value`. |
| `disabled` | `true \| false` | `false` | Disables pressing or focusing just this segment. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill treatment; the pressed state renders the variant's on-state. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-bs` | Height rung of the segment button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the segment button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; replaced by `square` when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between an icon and the label inside the segment. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the segment label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the segment label. |
| `iconOnly` | `true \| false` | `false` | Renders the segment as a compact square icon button; pair with `aria-label`. |
| `aria-label` | `string` | `—` | Accessible name for icon-only segments; forwarded to the button. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the segment button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the segment. |
| `children` | `Snippet<[{ pressed }]>` | `—` | Label and icon content of the segment. |
| `child` | `Snippet<[{ props; pressed }]>` | `—` | Escape hatch snippet to render a custom segment element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
