# Image API

## Image.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `src` | `string \| undefined` | `—` | Image URL; when absent the placeholder state renders instead of an `img`. |
| `alt` | `string` | `''` | Text alternative; empty marks the image decorative. Also used as the placeholder's label. |
| `fit` | `cover \| contain \| fill \| scale-down` | `cover` | Object-fit mode, mapped to `fit-cover \| fit-contain \| fit-fill \| fit-scale-down`. |
| `frame` | `1-1 \| 16-9 \| 9-16 \| 4-3 \| 3-4 \| 3-2 \| 2-3` | `—` | Aspect-ratio frame that crops the image via the matching `frame-*` class. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius, emitted as `data-shape` on the clipped wrapper. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-full` | Wrapper width step; `width-full` resolves to `wfull`. |
| `height` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `—` | Wrapper height step; without it (and without `frame`) the image keeps its intrinsic ratio. |
| `lazy` | `boolean` | `true` | Native lazy loading: emits `loading="lazy"` (vs `eager`) plus `decoding="async"`. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Placeholder text size, emitted as `data-text-size`. |
| `fallback` | `Snippet \| undefined` | `—` | Custom placeholder content shown while there is no image or loading failed. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the wrapper div. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the wrapper, added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
