# AppShell API

## AppShell.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `sidebarOpen` | `true \| false` | `true` | Bindable rail state: adds `.open` to the shell, which turns the left rail into the mobile overlay drawer. |
| `fit` | `true \| false` | `false` | Sizes the shell to its parent instead of the viewport, so it can live inside a bounded container or panel. |
| `clamped` | `true \| false` | `false` | Caps the header, body and footer at `--content-clamp` and centres them; inherited by the parts. |
| `surface` | `main \| panel \| surface \| vacant` | `main` | Background recipe of the shell canvas. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Base font size inherited by everything inside the shell. |
| `dismissable` | `true \| false` | `true` | Lets Escape close an open rail while focus is anywhere inside the shell. |
| `onSidebarOpenChange` | `(open: boolean) => void` | `—` | Called when the rail state changes through `bind:sidebarOpen` or the Escape dismissal. |
| `onKeyDown` | `(event: KeyboardEvent) => void` | `—` | Called after the shell handles its own keys, on the same event object. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the shell element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Shell parts in document order: `Header`, `Body`, `Footer`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## AppShell.Header

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `clamped` | `true \| false` | `—` | Overrides the shell's `clamped` for this row; unset inherits it. |
| `sticky` | `true \| false` | `true` | Keeps the pinned top-bar behaviour of the header recipe. |
| `bordered` | `true \| false` | `true` | Hairline under the header. |
| `surface` | `main \| panel \| surface \| vacant` | `surface` | Background recipe of the row. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `—` | Height override; unset keeps the theme's `--header-height`. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `—` | Space between header zones; unset keeps the recipe gap. |
| `label` | `string` | `—` | Extra accessible name for the banner landmark. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `header` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Header content; the recipe already distributes it edge to edge. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<header>`. |

## AppShell.Body

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `clamped` | `true \| false` | `—` | Overrides the shell's `clamped` for the rail row; unset inherits it. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `—` | Space between the rails and the main area. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the body row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `AppShell.Sidebar`, `AppShell.Main` and a second trailing `AppShell.Sidebar`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## AppShell.Sidebar

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `side` | `left \| right` | `left` | Which rail the element is: `left` is the navigation rail, `right` the table-of-contents rail. |
| `label` | `string` | `per side` | Accessible name of the complementary landmark; defaults to "Application sidebar" / "On this page". |
| `collapsible` | `true \| false` | `false` | Hides the rail completely while the shell's `sidebarOpen` is false, instead of relying on the breakpoint rules. |
| `surface` | `main \| panel \| surface \| vacant` | `panel` | Background recipe of the rail. |
| `bordered` | `true \| false` | `true` | Hairline between the rail and the main area. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-sm` | Inner padding of the rail. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `—` | Space between stacked rail blocks. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `aside` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Rail content, stacked as a column. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<aside>`. |

## AppShell.Main

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `solo` | `true \| false` | `false` | Adds the shell's inline gutters for a page without rails. |
| `scroll` | `true \| false` | `false` | Makes the main area its own scroll viewport with a thin scrollbar. |
| `stack` | `true \| false` | `true` | Lays children out as a flex column instead of normal block flow. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `—` | Space between stacked blocks. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `—` | Inner padding of the main area. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `—` | Font size step for the page body. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `main` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Page content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<main>`. |

## AppShell.Footer

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `main \| panel \| surface \| vacant` | `panel` | Background recipe of the footer row. |
| `bordered` | `true \| false` | `true` | Hairline above the footer. |
| `clamped` | `true \| false` | `—` | Overrides the shell's `clamped` for this row; unset inherits it. |
| `align` | `start \| center \| end` | `center` | Cross-axis alignment of the footer content. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `—` | Space between footer items. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of footer text. |
| `label` | `string` | `—` | Extra accessible name for the contentinfo landmark. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `footer` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Footer content; the recipe distributes it edge to edge. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<footer>`. |
