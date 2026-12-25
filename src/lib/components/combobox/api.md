# Combobox API

## Combobox.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `single \| multiple` | `required` | Chooses single-value autocomplete or multi-value tag selection. |
| `value` | `string \| string[]` | `'' \| []` | Bindable currently selected value or array of selected values. |
| `open` | `true \| false` | `false` | Bindable open state of the suggestions dropdown. |
| `inputValue` | `string` | `—` | Programmatic text input override synchronized with selection state. |
| `items` | `{ value: string; label: string; disabled?: boolean }[]` | `—` | Full option list used for label lookup and filtering. |
| `allowDeselect` | `true \| false` | `false` | Allows clearing the current selection on repeat click in single mode. |
| `disabled` | `true \| false` | `false` | Disables typing, opening, and item selection. |
| `required` | `true \| false` | `false` | Marks the backing form control as required. |
| `name` | `string` | `—` | Hidden form input name attribute for form submission. |
| `loop` | `true \| false` | `false` | Wraps arrow-key navigation around listbox boundaries. |
| `onValueChange` | `(value: string \| string[]) => void` | `—` | Called when the selected value or array changes. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the dropdown opens or closes. |
| `children` | `Snippet` | `—` | `Combobox.Input`, `Combobox.Trigger`, and `Combobox.Portal` subtree. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Combobox.Input

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Control height step of the text input field. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the text input field. |
| `defaultValue` | `string` | `—` | Initial uncontrolled text value when mounted with a preset value. |
| `clearOnDeselect` | `true \| false` | `false` | Clears input text automatically when the last item is deselected. |
| `placeholder` | `string` | `—` | Placeholder hint shown while input is empty. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<input>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom combobox input. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Combobox.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the dropdown toggle button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step matching sibling `Combobox.Input`. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the toggle button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and optional children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of trigger text. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override. |
| `iconOnly` | `true \| false` | `false` | Renders the trigger as a square icon button. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger `<button>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom icon or label replacing the default `luChevronsUpDown`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom toggle triggers. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Combobox.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target DOM element or selector where portal content mounts. |
| `disabled` | `true \| false` | `false` | Renders the dropdown inline instead of inside a portal when true. |
| `children` | `Snippet` | `—` | `Combobox.Content` element. |

## Combobox.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Overlay surface fill, border, and elevation for the suggestions panel. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the suggestions panel. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding framing the scroll viewport. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-xs` | Maximum width rung of the floating suggestions panel. |
| `side` | `top \| right \| bottom \| left` | `bottom` | Preferred placement side relative to `Combobox.Input`. |
| `sideOffset` | `number` | `6` | Pixel offset between input and floating list. |
| `align` | `start \| center \| end` | `start` | Cross-axis alignment relative to the input anchor. |
| `forceMount` | `true \| false` | `false` | Keeps the panel mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the content container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Viewport`, optional `Combobox.Arrow`, and scroll buttons. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet for custom floating containers. |

## Combobox.Viewport

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scroll viewport element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Filtered `Combobox.Item` and `Combobox.Group` entries. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom viewports. |

## Combobox.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the option group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Combobox.GroupHeading` and grouped `Combobox.Item` rows. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom groups. |

## Combobox.GroupHeading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Category label; must be rendered inside `Combobox.Group`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom headings. |

## Combobox.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Stored item value matched against `Combobox.Root.value`. |
| `label` | `string` | `value` | Human-readable label shown inside input when selected. |
| `disabled` | `true \| false` | `false` | Disables selecting this option. |
| `onHighlight` | `() => void` | `—` | Called when keyboard/pointer highlight moves onto this item. |
| `onUnhighlight` | `() => void` | `—` | Called when highlight leaves this item. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ selected; highlighted }]>` | `—` | Optional custom row body beside the trailing checkmark icon. |
| `child` | `Snippet<[{ props; selected; highlighted }]>` | `—` | Escape hatch snippet for custom suggestion items. |

## Combobox.ScrollUpButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `delay` | `(tick: number) => number` | `() => 50` | Repeat interval callback while pointer hovers the scroll-up handle. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scroll-up button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom indicator replacing the default chevron-up icon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom scroll-up buttons. |

## Combobox.ScrollDownButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `delay` | `(tick: number) => number` | `() => 50` | Repeat interval callback while pointer hovers the scroll-down handle. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scroll-down button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom indicator replacing the default chevron-down icon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom scroll-down buttons. |

## Combobox.Arrow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-inverse` | Arrow SVG fill colour matching the floating content surface. |
| `width` | `number` | `12` | Width of the arrow SVG in pixels. |
| `height` | `number` | `6` | Height of the arrow SVG in pixels. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom arrow graphic replacing the default SVG polygon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom arrows. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
