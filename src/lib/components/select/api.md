# Select API

## Select.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `single \| multiple` | `required` | Selects a single string value or a multi-select array of string values. |
| `value` | `string \| string[]` | `'' \| []` | Bindable currently selected value or values. |
| `open` | `true \| false` | `false` | Bindable open state of the select dropdown listbox. |
| `items` | `{ value: string; label: string; disabled?: boolean }[]` | `—` | Optional option list used for closed-trigger typeahead and `Select.Value` lookup. |
| `allowDeselect` | `true \| false` | `false` | Allows deselecting the active value in single-select mode. |
| `disabled` | `true \| false` | `false` | Disables opening and changing selection. |
| `required` | `true \| false` | `false` | Marks the backing form field as required. |
| `name` | `string` | `—` | Hidden form input field name for form submission. |
| `loop` | `true \| false` | `false` | Wraps arrow-key navigation from the last item back to the first. |
| `onValueChange` | `(value: string \| string[]) => void` | `—` | Called whenever the selected value changes. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the dropdown opens or closes. |
| `children` | `Snippet` | `—` | `Select.Trigger` and `Select.Portal` subtree. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Select.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the select trigger button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the select trigger button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the select trigger button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between value content and trailing chevron icon. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the trigger label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the trigger label. |
| `iconOnly` | `true \| false` | `false` | Renders a square trigger button and omits the trailing chevron. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Typically `Select.Value` or a custom trigger label. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom select trigger element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Select.Value

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | `—` | Fallback text shown when nothing is selected. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the value span element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[SelectValueSnippetProps]>` | `—` | Optional custom selection formatter; defaults to active label or comma-joined multi labels. |
| `child` | `Snippet<[{ props; selection; placeholder; disabled }]>` | `—` | Escape hatch snippet to render a custom value element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Select.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target DOM element or selector where portal content mounts. |
| `disabled` | `true \| false` | `false` | Renders dropdown content inline instead of inside a portal when true. |
| `children` | `Snippet` | `—` | `Select.Content` element. |

## Select.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Overlay surface fill, border, and elevation for the dropdown panel. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the dropdown container. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding framing the scroll viewport and buttons. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-xs` | Maximum width rung of the floating listbox panel. |
| `side` | `top \| right \| bottom \| left` | `bottom` | Preferred placement side relative to the trigger. |
| `sideOffset` | `number` | `6` | Distance in pixels between trigger and dropdown panel. |
| `align` | `start \| center \| end` | `start` | Cross-axis alignment relative to the trigger anchor. |
| `forceMount` | `true \| false` | `false` | Keeps dropdown content mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the floating content element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `ScrollUpButton`, `Viewport`, and `ScrollDownButton`. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet for custom floating listbox containers. |

## Select.Viewport

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scrolling listbox container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Scrollable `Select.Item` and `Select.Group` entries. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom viewport elements. |

## Select.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the option group container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Select.GroupHeading` and related `Select.Item` rows. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom group containers. |

## Select.GroupHeading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Category label; must be rendered inside `Select.Group`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom group headings. |

## Select.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Stored item value matched against `Select.Root.value`. |
| `label` | `string` | `value` | Human-readable label used for display and typeahead filtering. |
| `disabled` | `true \| false` | `false` | Disables pointer and keyboard selection on this option. |
| `onHighlight` | `() => void` | `—` | Fired when this option receives active highlight. |
| `onUnhighlight` | `() => void` | `—` | Fired when highlight leaves this option. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the option element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ selected; highlighted }]>` | `—` | Optional custom row body beside the trailing checkmark icon. |
| `child` | `Snippet<[{ props; selected; highlighted }]>` | `—` | Escape hatch snippet for custom option elements. |

## Select.ScrollUpButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `delay` | `(tick: number) => number` | `() => 50` | Repeat interval callback while pointer hovers the scroll-up handle. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scroll-up button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom indicator replacing the default chevron-up icon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom scroll-up buttons. |

## Select.ScrollDownButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `delay` | `(tick: number) => number` | `() => 50` | Repeat interval callback while pointer hovers the scroll-down handle. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scroll-down button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom indicator replacing the default chevron-down icon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom scroll-down buttons. |
