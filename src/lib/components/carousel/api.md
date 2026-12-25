# Carousel API

## Carousel.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | `0` | Bindable index of the first visible slide page. |
| `onIndexChange` | `(index: number) => void` | `—` | Called whenever the current slide page changes. |
| `onkeydown` | `EventHandler` | `—` | Extra key handler run before the carousel arrow-key navigation. |
| `loop` | `true \| false` | `false` | Wraps next, previous and autoplay around the ends of the rail. |
| `autoplay` | `true \| false \| number` | `false` | Auto-advance; `true` steps every 5000 ms, a number sets the interval in ms. Pauses on hover, focus and drag. |
| `perView` | `number` | `1` | How many slides share the rail at once; sizes each slide to a measured fraction of the track. |
| `label` | `string` | `'Carousel'` | Names the region for assistive technology. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the region element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Carousel.Track` plus optional `Carousel.Previous`, `Carousel.Next` and `Carousel.Pips`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Carousel.Track

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `draggable` | `true \| false` | `true` | Pointer-drag scrolling with momentum; adds the `is-draggable` and `is-dragging` states. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-bs` | Space token between slides inside the reel. |
| `onscroll` | `EventHandler` | `—` | Extra scroll handler run before the index sync. |
| `onpointerdown` | `EventHandler` | `—` | Extra pointer handler run before a drag may start. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the scrollable reel element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | The `Carousel.Slide` elements, laid out in one horizontal reel. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Carousel.Slide

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `—` | Accessible name for the slide; falls back to "Slide n of m". |
| `width` | `ClassValue` | `—` | Explicit width classes for the slide; overrides `perView` sizing. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the slide element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Slide content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Carousel.Previous

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill and border style of the arrow button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Height step of the arrow button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the arrow button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the icon and optional children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of button text. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override. |
| `iconOnly` | `true \| false` | `false` | Renders a square icon button; implied when no children are given. |
| `onclick` | `EventHandler` | `—` | Extra click handler run before the carousel steps back. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom button content replacing the default chevron icon. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## Carousel.Next

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill and border style of the arrow button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Height step of the arrow button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the arrow button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the icon and optional children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of button text. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override. |
| `iconOnly` | `true \| false` | `false` | Renders a square icon button; implied when no children are given. |
| `onclick` | `EventHandler` | `—` | Extra click handler run before the carousel steps forward. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom button content replacing the default chevron icon. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## Carousel.Pips

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner treatment of the pip that slides between the dots. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step scaling the em-based dot and pip size. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the pip row element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
