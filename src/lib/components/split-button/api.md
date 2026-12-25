# Split Button API

## SplitButton.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable open state of the attached menu. |
| `dir` | `ltr \| rtl` | `ltr` | Text direction handed to the Bits menu. |
| `onOpenChange` | `(open: boolean) => void` | — | Called when the disclosure menu opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | — | Called after the open/close transition finishes. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `primary` | Shared fill style for the action and trigger halves. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Shared height step for both halves. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius of the fused group outline. |
| `tone` | `neutral \| info \| success \| warning \| danger` | — | Status colour replacing `variant` on both halves. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Shared inner padding of the action half. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between label and icon inside the halves. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Shared label font size. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | — | Shared label colour override. |
| `disabled` | `true \| false` | `false` | Disables the action and the disclosure trigger together. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes on the fused group wrapper. |
| `children` | `Snippet` | — | `SplitButton.Action`, `SplitButton.Trigger`, `SplitButton.Portal` subtree. |

## SplitButton.Action

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `Variant` (same rungs as `SplitButton.Root`) | — | Overrides the group variant for this half. |
| `size` | `Size` (same rungs as `SplitButton.Root`) | — | Overrides the group height step. |
| `shape` | `ControlShape` | — | Overrides the group corner radius on this half. |
| `tone` | `Tone` | — | Overrides the group status colour. |
| `pad` | `Pad` | — | Overrides the group inner padding. |
| `gap` | `Gap` | — | Overrides the group inner gap. |
| `textSize` | `TextSize` | — | Overrides the group label size. |
| `textColor` | `TextColor` | — | Overrides the group label colour. |
| `iconOnly` | `true \| false` | `false` | Renders the action as a square holding one icon. |
| `pending` | `true \| false` | `false` | Forces the busy, locked state from outside. |
| `type` | `button \| submit \| reset` | `button` | Native button type attribute. |
| `disabled` | `true \| false` | — | Falls back to the group `disabled` when unset. |
| `onclick` | `(event: MouseEvent) => unknown` | — | Primary action; a returned Promise locks the button until it settles. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the action `<button>` element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Action label content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## SplitButton.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Open menu` | `aria-label` when no children snippet is given. |
| `variant` | `Variant` (same rungs as `SplitButton.Root`) | — | Overrides the group variant for the disclosure half. |
| `size` | `Size` | — | Overrides the group height step. |
| `shape` | `ControlShape` | — | Overrides the group corner radius on this half. |
| `tone` | `Tone` | — | Overrides the group status colour. |
| `pad` | `Pad` | — | Overrides the group inner padding. |
| `gap` | `Gap` | — | Overrides the group inner gap. |
| `textSize` | `TextSize` | — | Overrides the group label size. |
| `textColor` | `TextColor` | — | Overrides the group label colour. |
| `iconOnly` | `true \| false` | `true` | Square disclosure half with the chevron icon. |
| `type` | `button \| submit \| reset` | `button` | Native button type attribute. |
| `disabled` | `true \| false` | — | Falls back to the group `disabled` when unset. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger `<button>` element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Custom trigger content replacing the default `luChevronDown`. |

## SplitButton.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `true \| false \| (props) => boolean` | — | Mounts the menu layer outside its open animation window. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the portal container. |
| `children` | `Snippet` | — | The `SplitButton.Content` element. |

## SplitButton.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `OverlaySurface` | `elevated` | Floating surface recipe of the menu card. |
| `shape` | `ContainerShape` | `modern` | Corner radius of the menu card. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-xs` | Width rung of the opened menu. |
| `side` | `top \| right \| bottom \| left` | `bottom` | Preferred side the menu anchors to. |
| `sideOffset` | `number` | `6` | Gap in px between the group and the menu. |
| `align` | `start \| center \| end` | `start` | Alignment against the disclosure trigger. |
| `loop` | `true \| false` | `true` | Wraps arrow-key focus around the items. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Menu items and groups. |

## SplitButton.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the group element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Grouped menu items. |

## SplitButton.GroupHeading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `inset` | `true \| false` | `false` | Indents the heading to align with checked items. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Heading label text. |

## SplitButton.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `onSelect` | `(event) => void` | — | Called when the item is activated by click or Enter. |
| `disabled` | `true \| false` | `false` | Blocks selection on this item. |
| `inset` | `true \| false` | `false` | Indents the item to align with checked items. |
| `tone` | `neutral \| info \| success \| warning \| danger` | — | Status colour of the item label. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Icon and label content of the row. |

## SplitButton.Separator

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the separator element. |
| `class` | `ClassValue` | — | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | — | Optional content inside the rule. |
