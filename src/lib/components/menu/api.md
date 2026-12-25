# Menu API

## Menu.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable open state of the menu. |
| `dir` | `ltr \| rtl` | `ltr` | Reading direction for keyboard navigation and alignment. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the menu opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | `—` | Called after opening or closing transitions finish. |
| `children` | `Snippet` | `—` | `Menu.Trigger` and `Menu.Portal` subtree. |

## Menu.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the menu trigger button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the trigger button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the trigger button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and label children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the trigger label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the label. |
| `iconOnly` | `true \| false` | `false` | Makes the trigger a compact square icon button. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `disabled` | `true \| false` | `false` | Prevents the menu from opening from this trigger. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Trigger label and icon content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom menu trigger. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Menu.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target DOM element or selector where portal content mounts. |
| `disabled` | `true \| false` | `false` | Renders the menu inline instead of inside a portal when true. |
| `children` | `Snippet` | `—` | `Menu.Content` element. |

## Menu.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Surface fill, elevation, and backdrop recipe for the menu panel. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the menu panel. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding around menu items and groups. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-xs` | Maximum width rung of the menu container. |
| `side` | `top \| right \| bottom \| left` | `bottom` | Preferred placement side relative to the trigger. |
| `sideOffset` | `number` | `6` | Distance in pixels between trigger and menu panel. |
| `align` | `start \| center \| end` | `start` | Cross-axis alignment relative to the trigger anchor. |
| `loop` | `true \| false` | `true` | Loops arrow-key focus between last and first items. |
| `forceMount` | `true \| false` | `false` | Keeps the menu mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the menu container element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Items, groups, separators, and submenus. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet to render a custom menu container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Menu.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the menu group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Grouped headings and menu items. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom group element. |

## Menu.GroupHeading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `inset` | `true \| false` | `false` | Adds leading horizontal alignment space to match checkbox/radio items. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the group heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Section label text; must be rendered inside `Menu.Group` or `Menu.RadioGroup`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom heading element. |

## Menu.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `inset` | `true \| false` | `false` | Indents label content to align with leading-icon or toggle items. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Semantic foreground ink tone (such as `danger` for destructive items). |
| `disabled` | `true \| false` | `false` | Disables pointer and keyboard selection on this item. |
| `textValue` | `string` | `—` | Custom typeahead search string when label markup is complex. |
| `closeOnSelect` | `true \| false` | `true` | Closes the menu after activating this item. |
| `onSelect` | `(event: Event) => void` | `—` | Callback fired when clicked or activated via Enter/Space. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Icon, item label, and optional `Menu.Shortcut` content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom item element. |

## Menu.CheckboxGroup

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | `[]` | Bindable array of currently checked item values. |
| `onValueChange` | `(value: string[]) => void` | `—` | Called whenever the checked values array changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the checkbox group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Menu.CheckboxItem` entries sharing the array binding. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom group element. |

## Menu.CheckboxItem

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `checked` | `true \| false` | `false` | Bindable checked state driving the leading check indicator. |
| `indeterminate` | `true \| false` | `false` | Bindable mixed state rendering the dash indicator. |
| `value` | `string` | `''` | Value tracked when mounted inside `Menu.CheckboxGroup`. |
| `disabled` | `true \| false` | `false` | Prevents toggling this checkbox item. |
| `closeOnSelect` | `true \| false` | `true` | Closes the menu after toggling when true. |
| `onCheckedChange` | `(checked: boolean) => void` | `—` | Called when the checked boolean changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the checkbox item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ checked; indeterminate }]>` | `—` | Label content rendered beside the indicator slot. |
| `child` | `Snippet<[{ props; checked; indeterminate }]>` | `—` | Escape hatch snippet for custom checkbox items. |

## Menu.RadioGroup

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable selected value across child radio items. |
| `onValueChange` | `(value: string) => void` | `—` | Called when a different radio item is selected. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the radio group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Mutually exclusive `Menu.RadioItem` options. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom radio group element. |

## Menu.RadioItem

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Unique option value matched against `Menu.RadioGroup.value`. |
| `disabled` | `true \| false` | `false` | Prevents selecting this radio option. |
| `closeOnSelect` | `true \| false` | `true` | Closes the menu after selecting this option. |
| `onSelect` | `(event: Event) => void` | `—` | Callback fired when this radio option is selected. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the radio item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ checked }]>` | `—` | Label content rendered beside the dot indicator slot. |
| `child` | `Snippet<[{ props; checked }]>` | `—` | Escape hatch snippet for custom radio items. |

## Menu.Separator

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the separator rule element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom separator markup. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom separator. |

## Menu.Sub

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable open state of the nested submenu. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the submenu opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | `—` | Called after submenu transitions finish. |
| `children` | `Snippet` | `—` | `Menu.SubTrigger` and portaled `Menu.SubContent` elements. |

## Menu.SubTrigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `inset` | `true \| false` | `false` | Adds leading horizontal alignment space. |
| `openDelay` | `number` | `100` | Milliseconds of pointer hover before the submenu opens; `0` disables the delay. |
| `disabled` | `true \| false` | `false` | Disables opening the submenu. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the sub-trigger item. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Trigger label content rendered before the trailing chevron. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom sub-triggers. |

## Menu.SubContent

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Surface fill, elevation, and backdrop recipe for the submenu panel. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the submenu panel. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding around submenu items. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-xs` | Maximum width rung of the submenu panel. |
| `sideOffset` | `number` | `4` | Pixel offset from the parent menu edge. |
| `forceMount` | `true \| false` | `false` | Keeps the submenu mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the submenu container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Nested submenu items, groups, and separators. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet for custom submenu containers. |

## Menu.Arrow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-inverse` | Arrow SVG fill colour matching the floating menu panel. |
| `width` | `number` | `12` | Width of the arrow SVG in pixels. |
| `height` | `number` | `6` | Height of the arrow SVG in pixels. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the arrow wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom arrow graphic replacing the default SVG polygon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom arrow element. |

## Menu.Shortcut

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-muted` | Ink colour of the trailing shortcut hint. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the shortcut element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Shortcut text, conventionally `Cmd K` style key combos. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |
