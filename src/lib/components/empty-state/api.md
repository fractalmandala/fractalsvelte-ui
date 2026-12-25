# Empty-state API

## EmptyState.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `vertical \| horizontal` | `vertical` | Centred stacked block or a single inline row with the action pushed to the trailing edge. |
| `size` | `sm \| md \| lg` | `md` | Drives the pad, gap, media, title and copy ladders in one step. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `vacant` | Panel recipe of the state; `vacant` lets it sit flush inside a parent card. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius used when a surface is applied. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md`, `pad-xl`, `pad-2xl` per size | Overrides the size-driven inner padding. |
| `gap` | `— \| gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm`, `gap-md`, `gap-lg` per size | Overrides the stacked gutter between parts; the inline row keeps its own `gap-md`. |
| `measure` | `measure-xs \| measure-sm \| measure-md \| measure-bs \| measure-lg \| measure-xl \| measure-2xl \| measure-3xl \| measure-4xl \| measure-full` | `measure-md` | Line-length ceiling of the stacked block, so copy never runs edge to edge. |
| `label` | `string` | `—` | Accessible name; switches the region to `role="group"` when set. |
| `live` | `true \| false` | `false` | Announces the state through `role="status"`, for lists that empty out while filtering. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Media`, `Title`, `Description` and `Action`, in reading order. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## EmptyState.Media

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `icon` | `IconData \| false` | `luInbox` | Glyph from a pack such as `@fractaldesign/icons/lucide`; `false` drops it. |
| `iconSize` | `number` | `16`, `22`, `28` per size | Pixel size handed to the icon renderer. |
| `frame` | `true \| false` | `true` | Wraps the glyph in a `bg-panel border-subtle` tile sized by the state. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius of the framed tile. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the media container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Replaces the glyph entirely, e.g. an illustration built from existing recipes or a `Stack`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## EmptyState.Title

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `—` | Heading copy; renders nothing when both `text` and `children` are absent. |
| `level` | `2 \| 3 \| 4` | `3` | Heading tag emitted through `svelte:element`. |
| `size` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-bs`, `text-xl`, `text-2xl` per size | Font size step of the heading. |
| `weight` | `weight-500 \| weight-600 \| weight-700` | `weight-600` | Stroke weight of the heading. |
| `color` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Ink of the heading. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom content replacing `text`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## EmptyState.Description

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `—` | Supporting copy; renders nothing when both `text` and `children` are absent. |
| `size` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm`, `text-md`, `text-bs` per size | Font size step of the paragraph. |
| `color` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-secondary` | Ink of the paragraph. |
| `ref` | `HTMLParagraphElement \| null` | `null` | Bindable reference to the `p` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom content replacing `text`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<p>`. |

## EmptyState.Action

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `— \| gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs`, `gap-sm`, `gap-md` per size | Gutter between the buttons inside the action row. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the action row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Typically one or two `Button.Root` actions, or a `Text.Root` hint. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
