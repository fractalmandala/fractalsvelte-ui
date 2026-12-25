# Autocomplete API

## Autocomplete.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `single \| multiple` | `single` | Stores one picked value or an array of values. |
| `value` | `string \| string[]` | `'' \| []` | Bindable selected value or array of selected values. |
| `open` | `true \| false` | `false` | Bindable open state of the suggestions dropdown. |
| `inputValue` | `string` | `''` | Bindable text currently typed in the field; cleared by the clear button. |
| `items` | `{ value: string; label: string; disabled?: boolean }[]` | `—` | Full option list used for label lookup and selection state. |
| `disabled` | `true \| false` | `false` | Disables typing, opening, and item selection. |
| `required` | `true \| false` | `false` | Marks the backing form control as required. |
| `name` | `string` | `—` | Hidden form input name attribute for form submission. |
| `loop` | `true \| false` | `false` | Wraps arrow-key navigation around listbox boundaries. |
| `allowDeselect` | `true \| false` | `false` | Allows clearing the current selection on repeat click in single mode. |
| `onValueChange` | `(value: string \| string[]) => void` | `—` | Called when the selected value or array changes. |
| `onInputValueChange` | `(inputValue: string) => void` | `—` | Called whenever the typed field text changes. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the suggestions dropdown opens or closes. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the outer wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the wrapper. |
| `children` | `Snippet` | `—` | `Autocomplete.Input` plus the `Portal` subtree. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## Autocomplete.Input

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height rung applied to the field wrapper via `data-size`. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the field wrapper via `data-shape`. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `—` | Optional inline surface override on the field wrapper. |
| `icon` | `true \| false` | `true` | Shows the leading search icon inside the field. |
| `clearable` | `true \| false` | `true` | Shows the trailing clear button while the field has typed text. |
| `loading` | `true \| false` | `false` | Replaces the clear button with a spinning status indicator. |
| `invalid` | `true \| false` | `false` | Sets `aria-invalid="true"` so the field border takes the danger tone. |
| `defaultValue` | `string` | `—` | Initial uncontrolled text when the field mounts with a preset value. |
| `clearOnDeselect` | `true \| false` | `false` | Clears the text automatically when the last item is deselected. |
| `fieldClass` | `ClassValue` | `—` | Extra Fractalstyler classes on the outer field wrapper. |
| `oninput` | `(event: Event) => void` | `—` | Runs after the typed text is mirrored to `Autocomplete.Root`. |
| `ref` | `HTMLInputElement \| null` | `null` | Bindable reference to the `<input>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the `<input>` element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Autocomplete.Empty

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the empty-state row element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Message shown when the filtered suggestion list is empty. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Autocomplete.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target DOM element or selector where portal content mounts. |
| `disabled` | `true \| false` | `false` | Renders the dropdown inline instead of inside a portal when true. |
| `children` | `Snippet` | `—` | `Autocomplete.Content` element. |

## Autocomplete.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `elevated` | Overlay surface fill, border, and elevation for the suggestions panel. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the suggestions panel. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding framing the scroll viewport. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-xs` | Maximum width rung of the floating suggestions panel. |
| `side` | `top \| right \| bottom \| left` | `bottom` | Preferred placement side relative to the anchored field. |
| `sideOffset` | `number` | `6` | Pixel offset between field and floating list. |
| `align` | `start \| center \| end` | `start` | Cross-axis alignment relative to the field anchor. |
| `forceMount` | `true \| false` | `false` | Keeps the panel mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the content container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Viewport`, optional `Autocomplete.Arrow`, and scroll buttons. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet for custom floating containers. |

## Autocomplete.Viewport

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scroll viewport element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Filtered `Autocomplete.Item`, `Autocomplete.Group`, and `Autocomplete.Empty` entries. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom viewports. |

## Autocomplete.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the option group element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Autocomplete.GroupHeading` and grouped `Autocomplete.Item` rows. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom groups. |

## Autocomplete.GroupHeading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Category label; must be rendered inside `Autocomplete.Group`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom headings. |

## Autocomplete.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `required` | Stored item value matched against `Autocomplete.Root.value`. |
| `label` | `string` | `value` | Human-readable label shown in the field when selected. |
| `disabled` | `true \| false` | `false` | Disables selecting this suggestion. |
| `onHighlight` | `() => void` | `—` | Called when keyboard or pointer highlight moves onto this item. |
| `onUnhighlight` | `() => void` | `—` | Called when highlight leaves this item. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ selected; highlighted }]>` | `—` | Optional custom row body beside the trailing checkmark icon. |
| `child` | `Snippet<[{ props; selected; highlighted }]>` | `—` | Escape hatch snippet for custom suggestion items. |

## Autocomplete.Arrow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-inverse` | Arrow SVG fill colour matching the floating content surface. |
| `width` | `number` | `12` | Width of the arrow SVG in pixels. |
| `height` | `number` | `6` | Height of the arrow SVG in pixels. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom arrow graphic replacing the default SVG polygon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom arrows. |
