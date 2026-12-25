# ContextMenu API

## ContextMenu.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable open state of the pointer context menu. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the context menu opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | `—` | Called after opening or closing transitions finish. |
| `children` | `Snippet` | `—` | `ContextMenu.Trigger` and `ContextMenu.Portal` subtree. |

## ContextMenu.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `border-dashed bg-panel` | Optional inline surface replacing the dashed target dropzone look. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the right-click target region. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-lg` | Inner padding inside the target region. |
| `disabled` | `true \| false` | `false` | Disables opening the context menu on right-click. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the target trigger div. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Target region UI content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom context trigger region. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## ContextMenu.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target DOM element or selector where portal content mounts. |
| `disabled` | `true \| false` | `false` | Renders the context menu inline instead of inside a portal when true. |
| `children` | `Snippet` | `—` | `ContextMenu.Content` element. |

## ContextMenu.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Surface fill, elevation, and backdrop recipe for the floating menu. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the context menu panel. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding around menu items and groups. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-xs` | Maximum width rung of the context menu panel. |
| `sideOffset` | `number` | `4` | Pixel offset from the pointer coordinates. |
| `loop` | `true \| false` | `true` | Loops arrow-key focus between last and first items. |
| `forceMount` | `true \| false` | `false` | Keeps the menu mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the context menu panel. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Menu items, groups, separators, and submenus. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet to render a custom floating container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## ContextMenu.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the menu group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Grouped headings and menu items. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom group element. |

## ContextMenu.GroupHeading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `inset` | `true \| false` | `false` | Adds leading horizontal alignment space to match toggle items. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Section heading text; must be rendered inside `ContextMenu.Group` or `ContextMenu.RadioGroup`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom heading element. |

## ContextMenu.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `inset` | `true \| false` | `false` | Indents label content to align with leading-icon or toggle items. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Semantic foreground ink tone (such as `danger` for destructive items). |
| `disabled` | `true \| false` | `false` | Disables pointer and keyboard activation. |
| `closeOnSelect` | `true \| false` | `true` | Closes the context menu after selecting this item. |
| `onSelect` | `(event: Event) => void` | `—` | Callback fired when this item is selected. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Icon and label content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom menu item. |

## ContextMenu.CheckboxGroup

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | `[]` | Bindable array of checked item values. |
| `onValueChange` | `(value: string[]) => void` | `—` | Called when the checked values array changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `CheckboxItem` controls bound to `value`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom groups. |

## ContextMenu.CheckboxItem

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `checked` | `true \| false` | `false` | Bindable checked state displaying a checkmark icon. |
| `indeterminate` | `true \| false` | `false` | Bindable mixed state displaying a minus indicator icon. |
| `value` | `string` | `''` | Value tracked when mounted inside `CheckboxGroup`. |
| `disabled` | `true \| false` | `false` | Disables toggling this checkbox item. |
| `closeOnSelect` | `true \| false` | `true` | Closes the menu after toggling when true. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the checkbox item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ checked; indeterminate }]>` | `—` | Label content rendered beside the indicator slot. |
| `child` | `Snippet<[{ props; checked; indeterminate }]>` | `—` | Escape hatch snippet for custom checkbox items. |

## ContextMenu.RadioGroup

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable selected option value. |
| `onValueChange` | `(value: string) => void` | `—` | Called when the active radio selection changes. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the radio group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Mutually exclusive `RadioItem` options. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom radio groups. |

## ContextMenu.RadioItem

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Unique option value matched against `RadioGroup.value`. |
| `disabled` | `true \| false` | `false` | Prevents selecting this radio option. |
| `closeOnSelect` | `true \| false` | `true` | Closes the menu after selection when true. |
| `onSelect` | `(event: Event) => void` | `—` | Callback fired when this option is selected. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the radio item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ checked }]>` | `—` | Label content rendered beside the indicator slot. |
| `child` | `Snippet<[{ props; checked }]>` | `—` | Escape hatch snippet for custom radio items. |

## ContextMenu.Separator

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the divider rule element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom divider markup. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom separators. |

## ContextMenu.Sub

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable open state of the nested submenu. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the submenu opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | `—` | Called after submenu transitions finish. |
| `children` | `Snippet` | `—` | `SubTrigger` and portaled `SubContent` elements. |

## ContextMenu.SubTrigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `inset` | `true \| false` | `false` | Adds leading horizontal alignment space. |
| `openDelay` | `number` | `0` | Hover delay in milliseconds before opening the submenu. |
| `disabled` | `true \| false` | `false` | Disables opening the submenu. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the sub-trigger item. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Trigger label rendered before the trailing chevron. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom sub-triggers. |

## ContextMenu.SubContent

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

## ContextMenu.Arrow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-inverse` | Arrow SVG fill colour matching the floating menu panel. |
| `width` | `number` | `12` | Width of the arrow SVG in pixels. |
| `height` | `number` | `6` | Height of the arrow SVG in pixels. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the arrow wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom arrow graphic replacing the default SVG polygon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom arrow element. |
