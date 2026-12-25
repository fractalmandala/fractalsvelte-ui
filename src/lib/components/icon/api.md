# Icon API

## Icon.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `icon` | `IconData` | `required` | Glyph imported from a pack, e.g. `luSearch` from `@fractaldesign/icons/lucide`. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl \| inherit` | `h-md` | Edge of the icon box; `inherit` drops the box so the glyph follows the surrounding font size. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Semantic colour; unset inherits `currentColor` from the surrounding text. |
| `weight` | `light \| regular \| bold` | `—` | Rewrites the glyph's `stroke-width` (1.5 / 2 / 2.75); unset keeps the pack's own value. |
| `motion` | `none \| spin \| pulse` | `none` | Continuous animation for loading and live affordances. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `—` | Font size step of the wrapper, which is what `size="inherit"` scales against. |
| `label` | `string` | `—` | Accessible name; the glyph is then announced as an image with that name. |
| `decorative` | `true \| false` | `—` | Forces the glyph out of the accessibility tree; defaults to hidden whenever there is no `label`. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |
