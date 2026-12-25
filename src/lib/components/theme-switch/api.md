# ThemeSwitch API

## ThemeSwitch.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `mode` | `light \| dark \| system` | `system` | Bindable chosen theme; `system` follows the operating system. |
| `order` | `ThemeMode[]` | `['light', 'dark', 'system']` | Ordered set the switch cycles and roves through; empty falls back to all three. |
| `attribute` | `string` | `data-mode` | Attribute written on the target element, the hook the app's theme contract reads. |
| `storageKey` | `string` | `fractalsvelte-ui-mode` | `localStorage` key the choice is persisted under and other tabs are matched on. |
| `systemMedia` | `string` | `(prefers-color-scheme: dark)` | Media query evaluated while `mode` is `system`. |
| `target` | `HTMLElement \| null` | `null` | Element to stamp; `null` resolves to `document.documentElement`. |
| `persist` | `true \| false` | `true` | Writes every change to `localStorage` so a reload keeps the theme. |
| `sync` | `true \| false` | `true` | Listens for `storage` events so other tabs update the same control live. |
| `restore` | `true \| false` | `false` | Adopts the stored value on mount; use for uncontrolled instances. |
| `disabled` | `true \| false` | `false` | Blocks every child control from changing the theme. |
| `onModeChange` | `(mode: ThemeMode, resolved: ThemeResolution) => void` | `—` | Called after mount whenever the choice or the resolved mode changes. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Toggles, groups, or any subtree reading the switch through context. |

## ThemeSwitch.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | `Theme` | Accessible name of the `radiogroup`. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Direction the options are laid out and arrow-keyed through. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Space between the option buttons. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `ThemeSwitch.Option` buttons. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## ThemeSwitch.Option

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `light \| dark \| system` | `required` | Theme this radio selects; must appear in `Root.order`. |
| `label` | `string` | mode name | Visible text override shown when `iconOnly` is off. |
| `ariaLabel` | `string` | `${label} theme` | Accessible name of the radio. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill and border style; the active option adds `.selected`. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the option button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius of the option button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the icon and the label. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the option label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit label colour override. |
| `iconOnly` | `true \| false` | `false` | Square option that shows only the theme glyph. |
| `iconSize` | `number` | `14` | Pixel size of the theme glyph. |
| `disabled` | `true \| false` | `false` | Blocks selecting this option. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the option `<button>`. |
| `onclick` | `(event: MouseEvent) => void` | `—` | Called before the selection is applied; `preventDefault()` cancels it. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[active: boolean]>` | `—` | Custom option body, given whether this option is current. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## ThemeSwitch.Toggle

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the cycle button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the cycle button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius of the cycle button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between glyph and label. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit label colour override. |
| `iconOnly` | `true \| false` | `true` | Square button showing only the current theme glyph. |
| `label` | `string` | current mode name | Visible text when `iconOnly` is off. |
| `ariaLabel` | `string` | `Switch theme from x to y` | Accessible name of the button. |
| `step` | `number` | `1` | Steps to move through `Root.order` per activation; negative walks backwards. |
| `iconSize` | `number` | `15` | Pixel size of the theme glyph. |
| `disabled` | `true \| false` | `false` | Blocks cycling. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the toggle `<button>`. |
| `onclick` | `(event: MouseEvent) => void` | `—` | Called before cycling; `preventDefault()` cancels it. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[mode: ThemeMode]>` | `—` | Custom button body, given the current mode. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |
