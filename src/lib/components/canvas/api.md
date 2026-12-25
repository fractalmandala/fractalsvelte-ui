# Canvas API

## Canvas.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tool` | `pen \| eraser` | `pen` | Bindable active drawing tool; the eraser paints with `destination-out` at 4× `strokeWidth`. |
| `strokeWidth` | `number` (px) | `2` | Stroke width in CSS pixels; erasers use four times this width. |
| `color` | any `text-*` class | `text-primary` | Fractalstyler color class applied to the surface; the pen color is read back from it with `getComputedStyle().color`. |
| `strokeCount` | `number` | `—` | Bindable read-out of the number of committed strokes, kept in sync by the Root. |
| `disabled` | `true \| false` | `false` | Blocks drawing and tool changes; the surface renders `dim pointer-none`. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the wrapper. |
| `children` | `Snippet` | `—` | `Surface`, `Toolbar`, and anything else. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Canvas.Surface

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Draw here'` | `aria-label` for the canvas element. |
| `frame` | `1-1 \| 16-9 \| 9-16 \| 4-3 \| 3-4 \| 3-2 \| 2-3` | `16-9` | Aspect frame of the drawing stage via `frame-*`. |
| `cursor` | `crosshair \| move \| default` | `crosshair` | Cursor ladder class shown while over the stage. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius of the painted bitmap via `data-shape`. |
| `ref` | `HTMLCanvasElement \| null` | `null` | Bindable reference to the canvas element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## Canvas.Toolbar

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `align` | `start \| center \| end` | `start` | Main-axis placement of the toolbar contents. |
| `gap` | `'' \| gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between toolbar items. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the bar. |
| `children` | `Snippet` | `—` | `ToolButton` / `ActionButton` parts and free content. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## Canvas.ToolButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tool` | `pen \| eraser` | `required` | Which tool this button activates; also the default label text. |
| `label` | `string \| undefined` | `'Use the <tool> tool'` | `aria-label` override for the button. |
| `variant` | any Button `Variant` | `outline` | Button look passed to `buildButtonAttrs`. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Button height step. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` (via attrs) | Button corner radius. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the button. |
| `children` | `Snippet` | `—` | Custom content replacing the default icon + tool name. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |

## Canvas.ActionButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `action` | `undo \| redo \| clear \| download` | `required` | History or export action this button runs. |
| `label` | `string \| undefined` | per action | `aria-label` override for the button. |
| `fileName` | `string` | `drawing.png` | Download file name for the PNG produced by `canvas.toDataURL`. |
| `variant` | any Button `Variant` | `outline` | Button look passed to `buildButtonAttrs`. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Button height step. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` (via attrs) | Button corner radius. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the button. |
| `children` | `Snippet` | `—` | Custom content replacing the default lucide icon. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
