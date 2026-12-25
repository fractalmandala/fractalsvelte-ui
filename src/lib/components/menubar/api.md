# Menubar API

## Menubar.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable active menu value in the bar. |
| `loop` | `true \| false` | `true` | Wraps horizontal arrow-key focus between bar triggers. |
| `dir` | `ltr \| rtl` | `ltr` | Reading direction for keyboard navigation and alignment. |
| `onValueChange` | `(value: string) => void` | `—` | Called when the open menu in the bar changes. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `outlined` | Bar container fill and border treatment. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the menubar container. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding inside the menubar container. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between top-level `Menubar.Trigger` controls. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the menubar root element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Top-level `Menubar.Menu` entries. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom menubar root. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Menubar.Menu

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `—` | Unique identifier matching `Menubar.Root.value`. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when this menu opens or closes. |
| `children` | `Snippet` | `—` | Paired `Menubar.Trigger` and `Menubar.Portal` content. |

## Menubar.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill and border style of the bar trigger button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-md` | Height step of the bar trigger button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the bar trigger button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and label children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the bar label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the label. |
| `iconOnly` | `true \| false` | `false` | Renders the trigger as a compact square icon button. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger button element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Trigger label content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom bar triggers. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Menubar.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target DOM element or selector where portal content mounts. |
| `disabled` | `true \| false` | `false` | Renders the menu inline instead of inside a portal when true. |
| `children` | `Snippet` | `—` | `Menubar.Content` element. |

## Menubar.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Surface fill, elevation, and backdrop recipe for the menu panel. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the menu panel. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding around menu items and groups. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-xs` | Maximum width rung of the menu container. |
| `side` | `top \| right \| bottom \| left` | `bottom` | Preferred placement side relative to the bar trigger. |
| `sideOffset` | `number` | `6` | Distance in pixels below the menubar trigger. |
| `align` | `start \| center \| end` | `start` | Cross-axis alignment relative to the bar trigger. |
| `loop` | `true \| false` | `true` | Loops arrow-key focus between last and first items. |
| `forceMount` | `true \| false` | `false` | Keeps the menu panel mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the menu container element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Menu items, groups, separators, and submenus. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet for custom menu containers. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Menubar.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Grouped headings and items. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom groups. |

## Menubar.GroupHeading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `inset` | `true \| false` | `false` | Adds leading horizontal alignment space to match toggle items. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Section heading text; must be rendered inside `Menubar.Group` or `Menubar.RadioGroup`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom headings. |

## Menubar.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `inset` | `true \| false` | `false` | Indents label content to align with leading-icon or toggle items. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Semantic foreground ink tone (such as `danger` for destructive items). |
| `disabled` | `true \| false` | `false` | Disables pointer and keyboard selection. |
| `closeOnSelect` | `true \| false` | `true` | Closes the active menubar menu after selection. |
| `onSelect` | `(event: Event) => void` | `—` | Callback fired when this item is selected. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Icon and label content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom menu items. |

## Menubar.CheckboxGroup

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | `[]` | Bindable array of checked item values. |
| `onValueChange` | `(value: string[]) => void` | `—` | Called when the checked values array changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the checkbox group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `CheckboxItem` controls sharing `value`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom groups. |

## Menubar.CheckboxItem

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `checked` | `true \| false` | `false` | Bindable checked state displaying a checkmark icon. |
| `indeterminate` | `true \| false` | `false` | Bindable mixed state displaying a minus indicator icon. |
| `value` | `string` | `''` | Value tracked when mounted inside `CheckboxGroup`. |
| `disabled` | `true \| false` | `false` | Prevents toggling this item. |
| `closeOnSelect` | `true \| false` | `true` | Closes the menu after toggling when true. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the checkbox item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ checked; indeterminate }]>` | `—` | Label content rendered beside the indicator slot. |
| `child` | `Snippet<[{ props; checked; indeterminate }]>` | `—` | Escape hatch snippet for custom checkbox items. |

## Menubar.RadioGroup

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable active option value across radio items. |
| `onValueChange` | `(value: string) => void` | `—` | Called when the selected radio value changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the radio group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Mutually exclusive `RadioItem` options. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom radio groups. |

## Menubar.RadioItem

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Option identifier matched against `RadioGroup.value`. |
| `disabled` | `true \| false` | `false` | Prevents selecting this option. |
| `closeOnSelect` | `true \| false` | `true` | Closes the menu after selecting this option. |
| `onSelect` | `(event: Event) => void` | `—` | Callback fired when selected. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the radio item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ checked }]>` | `—` | Label content rendered beside the indicator slot. |
| `child` | `Snippet<[{ props; checked }]>` | `—` | Escape hatch snippet for custom radio items. |

## Menubar.Separator

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the divider rule element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom divider markup. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom separators. |

## Menubar.Sub

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable open state of the nested submenu. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the submenu opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | `—` | Called after submenu transitions finish. |
| `children` | `Snippet` | `—` | `SubTrigger` and portaled `SubContent` elements. |

## Menubar.SubTrigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `inset` | `true \| false` | `false` | Adds leading horizontal alignment space. |
| `openDelay` | `number` | `0` | Hover delay in milliseconds before opening the submenu. |
| `disabled` | `true \| false` | `false` | Disables opening the submenu. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the sub-trigger item. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Label rendered before the trailing chevron. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom sub-triggers. |

## Menubar.SubContent

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Surface fill, elevation, and backdrop recipe for the submenu panel. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the submenu panel. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding around submenu items. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-xs` | Maximum width rung of the submenu panel. |
| `sideOffset` | `number` | `4` | Pixel offset from the parent menu edge. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the submenu container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Nested submenu items, groups, and separators. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet for custom submenu containers. |

## Menubar.Arrow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-inverse` | Arrow SVG fill colour matching the floating menu panel. |
| `width` | `number` | `12` | Width of the arrow SVG in pixels. |
| `height` | `number` | `6` | Height of the arrow SVG in pixels. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the arrow wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom arrow graphic replacing the default SVG polygon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom arrows. |
