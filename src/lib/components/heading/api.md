# Heading API

## Heading.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2` | Semantic heading level; picks the rendered `h1`-`h6` tag. |
| `size` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `—` | Visual level, decoupled from the tag. Falls back to `level` when omitted. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl \| text-4xl \| text-5xl` | `—` | Explicit font size step. Falls back to the per-level scale when omitted. |
| `weight` | `weight-300 \| weight-400 \| weight-500 \| weight-600 \| weight-700 \| weight-800` | `—` | Explicit font weight. Falls back to the per-level weight scale when omitted. |
| `tracking` | `ls-tight-xl \| ls-tight-lg \| ls-tight-bs \| ls-wide-bs \| ls-wide-lg \| ls-wide-xl` | `—` | Letter-spacing step; tight for display sizes, wide for uppercase eyebrows. |
| `textColor` | `TextColor` | `text-primary` | Ink class of the heading. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the rendered heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Heading text. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
