# Tooltip API

## Tooltip.Provider

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `delayDuration` | `number` | `700` | Hover delay in milliseconds before nested tooltips open. |
| `skipDelayDuration` | `number` | `300` | Grace window in milliseconds before re-incurring the hover delay. |
| `disableHoverableContent` | `true \| false` | `false` | Closes nested tooltips when moving the cursor over their content. |
| `disableCloseOnTriggerClick` | `true \| false` | `false` | Keeps tooltips open when clicking their triggers. |
| `disabled` | `true \| false` | `false` | Disables all nested tooltips inside this provider. |
| `ignoreNonKeyboardFocus` | `true \| false` | `false` | Blocks tooltips from opening on pointer or programmatic focus. |
| `children` | `Snippet` | `—` | Subtree of `Tooltip.Root` instances sharing provider timings. |

## Tooltip.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | `true \| false` | `false` | Bindable open state of the tooltip. |
| `triggerId` | `string \| null` | `null` | Bindable active trigger id in single-tooltip tether mode. |
| `delayDuration` | `number` | `700` | Hover delay in milliseconds before this tooltip opens. |
| `disableHoverableContent` | `true \| false` | `false` | Closes the tooltip when hovering its floating content. |
| `disableCloseOnTriggerClick` | `true \| false` | `false` | Prevents closing when the user clicks the trigger button. |
| `disabled` | `true \| false` | `false` | Disables opening for this tooltip. |
| `ignoreNonKeyboardFocus` | `true \| false` | `false` | Suppresses opening on non-keyboard focus. |
| `tether` | `TooltipTether` | `—` | Shared tether connecting detached triggers to one tooltip root. |
| `onOpenChange` | `(open: boolean) => void` | `—` | Called when the tooltip opens or closes. |
| `onOpenChangeComplete` | `(open: boolean) => void` | `—` | Called after opening or closing transitions finish. |
| `children` | `Snippet \| Snippet<[TooltipRootSnippetProps]>` | `—` | `Tooltip.Trigger` and `Tooltip.Portal` subtree. |

## Tooltip.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `outline` | Fill and border style of the trigger button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step of the trigger button. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius preset of the trigger button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner horizontal padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and label children. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size step of the trigger label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit text colour override for the label. |
| `iconOnly` | `true \| false` | `false` | Makes the trigger a compact square icon button. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the trigger element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Trigger button content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to attach tooltip listeners onto custom buttons. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Tooltip.Portal

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `to` | `Element \| string` | `document.body` | Target DOM element or selector where portal content mounts. |
| `disabled` | `true \| false` | `false` | Renders tooltip content inline instead of inside a portal when true. |
| `children` | `Snippet` | `—` | `Tooltip.Content` element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Tooltip.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `surface` | `elevated \| overlayed \| paneled \| glass` | `—` | Optional overlay surface; omitted renders the inverted ink recipe. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius preset of the tooltip bubble. |
| `pad` | `pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-sm py-xs` | Inner padding overriding the compact tooltip padding default. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `—` | Optional maximum width rung for multi-line tooltips. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font size step inside the tooltip bubble. |
| `side` | `top \| right \| bottom \| left` | `top` | Preferred side relative to the trigger before collision flipping. |
| `sideOffset` | `number` | `6` | Distance in pixels between trigger and tooltip bubble. |
| `align` | `start \| center \| end` | `center` | Cross-axis alignment relative to the trigger. |
| `forceMount` | `true \| false` | `false` | Keeps the tooltip element mounted in the DOM when closed. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the tooltip content element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ open }]>` | `—` | Tooltip text and optional `Tooltip.Arrow`. |
| `child` | `Snippet<[{ props; wrapperProps; open }]>` | `—` | Escape hatch snippet to render a custom floating container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Tooltip.Arrow

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `inferred` | Arrow SVG fill colour; defaults to matching `Tooltip.Content`. |
| `width` | `number` | `10` | Width of the arrow SVG in pixels. |
| `height` | `number` | `5` | Height of the arrow SVG in pixels. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the arrow wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Optional custom arrow graphic replacing the default SVG polygon. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet to render a custom arrow element. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
