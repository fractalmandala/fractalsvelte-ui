# Flow API

## Flow.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `single \| multiple` | `single` | Stores one selected node id or an array of selected ids. |
| `selected` | `string \| string[]` | `'' \| []` | Bindable id or id array of the selected nodes. |
| `zoom` | `number` | `1` | Bindable scale of the content plane, clamped to `minZoom` and `maxZoom`. |
| `minZoom` | `number` | `0.4` | Lower clamp for `zoom`. |
| `maxZoom` | `number` | `2.5` | Upper clamp for `zoom`. |
| `zoomStep` | `number` | `0.2` | Zoom delta applied by the buttons, the wheel and the `+` and `-` keys. |
| `columns` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2` | Grid columns of the plane, so auto-placed nodes land by DOM index. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-lg` | Grid gap between auto-placed nodes. |
| `height` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-3xl` | Height of the canvas frame; the plane scrolls into it by panning. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the canvas frame. |
| `surface` | `elevated \| outlined \| vacant \| overlayed \| paneled \| glass` | `paneled` | Surface recipe of the canvas frame. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-md` | Inset between the frame and the content plane. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step inherited by node cards and edge labels. |
| `pannable` | `true \| false` | `true` | Drags the plane when the pointer goes down on empty canvas. |
| `zoomable` | `true \| false` | `true` | Allows the buttons, the wheel and the zoom keys. |
| `draggable` | `true \| false` | `true` | Allows nodes to be dragged to a free position. |
| `disabled` | `true \| false` | `false` | Ignores pointer and keyboard interaction and dims the canvas. |
| `label` | `string` | `Flow diagram` | Accessible name of the selectable node set. |
| `labelledBy` | `string` | `—` | Id of an external element that names the canvas instead of `label`. |
| `onZoomChange` | `(zoom: number) => void` | `—` | Called with the clamped zoom whenever it changes. |
| `onSelectedChange` | `(selected: string \| string[]) => void` | `—` | Called whenever the selection changes. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the canvas frame element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Flow.Node` and `Flow.Edge` parts drawn on the plane. |
| `controls` | `Snippet` | `—` | Overlay drawn inside the frame but outside the scaled plane, e.g. `Flow.Controls`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Flow.Node

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `required` | Stable node id used by selection, edges and the roving tab stop. |
| `label` | `string` | `id` | Title row of the card and the announced name. |
| `description` | `string` | `—` | Quiet second line under the title. |
| `x` | `number` | `—` | Canvas offset in pixels from the plane origin; presence pins the node absolutely. |
| `y` | `number` | `—` | Canvas offset in pixels from the plane origin; presence pins the node absolutely. |
| `status` | `neutral \| info \| success \| warning \| danger` | `—` | Tone of the leading status dot drawn before the title. |
| `disabled` | `true \| false` | `false` | Skips the node in arrow navigation and blocks selection. |
| `draggable` | `true \| false` | root `draggable` | Per-node override of pointer dragging. |
| `onclick` | `(event) => void` | `—` | Extra click handler run before the node selects itself. |
| `leading` | `Snippet<[{ selected; focused; dragging; placed }]>` | `—` | Slot before the title, for glyphs and avatars. |
| `trailing` | `Snippet<[{ selected; focused; dragging; placed }]>` | `—` | Slot after the title, for counts and badges. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the `role="option"` card element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the card. |
| `children` | `Snippet` | `—` | Card body, including any `Flow.Handle` ports. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Flow.Handle

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `side` | `left \| right \| top \| bottom` | `right` | Edge of the owning node the port is parked on. |
| `id` | `string` | `<nodeId>:<side>` | Identifier an `Flow.Edge` uses as `source` or `target`. |
| `label` | `string` | `<side> handle on <nodeId>` | Tooltip text describing the port. |
| `connected` | `true \| false` | `true` | Paints the port as live rather than as a muted socket. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the port element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the port. |
| `children` | `Snippet` | `—` | Custom port artwork replacing the plain socket. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## Flow.Edge

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `source` | `string` | `required` | Node id or `Flow.Handle` id the connector starts from. |
| `target` | `string` | `required` | Node id or `Flow.Handle` id the connector ends at. |
| `sourceSide` | `left \| right \| top \| bottom` | `auto` | Forces which node edge an unhandled `source` leaves from. |
| `targetSide` | `left \| right \| top \| bottom` | `auto` | Forces which node edge an unhandled `target` arrives at. |
| `label` | `string` | `—` | Upright text parked at the midpoint of the connector. |
| `stroke` | `solid \| dashed` | `solid` | Solid painted bar, or a dashed 1px rule. |
| `tone` | `muted \| neutral \| info \| success \| warning \| danger` | `muted` | Paint of the connector; `muted` follows the selected-state token. |
| `thickness` | `number` | `2` | Bar thickness in canvas pixels, clamped from 1 to 6 and ignored when dashed. |
| `marker` | `none \| start \| end \| both` | `none` | Round cap drawn on the named end of the connector, the closest honest stand-in for an arrow head. |
| `markerSize` | `number` | `7` | Diameter of the end cap in canvas pixels, clamped from 3 to 14. |
| `pulse` | `true \| false` | `false` | Adds `.anim-pulse` for an in-flight connection. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the connector bar element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the connector bar. |
| `children` | `Snippet` | `—` | Custom midpoint content replacing `label`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Flow.Controls

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `place` | `top-left \| top-right \| bottom-left \| bottom-right` | `bottom-right` | Pin of the control cluster inside the canvas frame. |
| `orientation` | `row \| column` | `row` | Lays the cluster out horizontally or stacked. |
| `zoomIn` | `true \| false` | `true` | Shows the zoom-in button. |
| `zoomOut` | `true \| false` | `true` | Shows the zoom-out button. |
| `fit` | `true \| false` | `true` | Shows the fit-to-content button. |
| `reset` | `true \| false` | `true` | Shows the reset-view button that restores zoom 1 and zero pan. |
| `showZoom` | `true \| false` | `true` | Prints the live zoom percentage beside the buttons. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `secondary` | Fill and border style of the buttons. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Height step of the buttons. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the buttons. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Horizontal padding of a button when `iconOnly` is off. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between an icon and its label inside a button. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of button labels. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit button text colour override. |
| `iconOnly` | `true \| false` | `true` | Square icon buttons; turn off to give the buttons label children. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the cluster element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Additional controls appended after the built-in buttons. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
