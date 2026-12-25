# Stepper API

## Stepper.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `0` | Bindable index of the active step; clamped to the registered steps by the component. |
| `orientation` | `vertical \| horizontal` | `horizontal` | Whether triggers sit in a wrapping row with content under each step, or in a stacked column. |
| `linear` | `true \| false` | `false` | Blocks jumping more than one step ahead, and marks the unreachable steps as locked. |
| `dense` | `true \| false` | `false` | Smaller indicators, tighter gaps and a reduced content gutter. |
| `connectors` | `true \| false` | `true` | Draws the rules between indicators with the `bt-sub` border utility. |
| `disabled` | `true \| false` | `false` | Freezes every trigger, ignores activation and keyboard navigation. |
| `loop` | `true \| false` | `false` | Wraps Last Arrow / End back to the first usable step and First Arrow forward to the last. |
| `label` | `string` | `—` | Accessible name set through `aria-label` on the list. |
| `labelledBy` | `string` | `—` | Id of an external element naming the list through `aria-labelledby`. |
| `describedBy` | `string` | `—` | Ids of external hint elements wired through `aria-describedby`. |
| `indicatorSize` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-bs`, `h-sm` when dense | Height ladder used for the square indicator bead. |
| `indicatorShape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius of the indicator bead. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the trigger labels. |
| `onValueChange` | `(value: number) => void` | `—` | Called with the new index whenever the active step changes. |
| `onkeydown` | `(event: KeyboardEvent & { currentTarget: EventTarget & HTMLOListElement }) => void` | `—` | Runs before the built-in arrow handling; calling `preventDefault` opts a key out. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `ol` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Stepper.Step` entries, in visit order. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<ol>`. |

## Stepper.Step

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Step N` | Name of the step: used by the trigger's fallback text, the live announcement and `aria-label`. |
| `completed` | `true \| false` | `false` | Reports the step as done even when the index has not passed it, e.g. an optional step skipped early. |
| `error` | `true \| false` | `false` | Overrides the status with `error`: alert glyph, danger tone and heavier ink. |
| `disabled` | `true \| false` | `false` | Removes the step from keyboard navigation and blocks activation. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `li` element carrying `aria-current="step"`. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the list item. |
| `children` | `Snippet<[{ index; total; status; selected; locked }]>` | `—` | `Stepper.Trigger` and, optionally, a `Stepper.Content` panel for this step. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<li>`. |

## Stepper.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | step `label` | Visible label; `children` wins over both when supplied. |
| `label` | `string` | — | `aria-label` for icon-only triggers, where the visible text is absent. |
| `indicator` | `true \| false` | `true` | Renders the built-in `Stepper.Indicator` bead before the label. |
| `disabled` | `true \| false` | `false` | Blocks this trigger on top of the step's own disabled state. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | Root `textSize` | Font size step of the label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | ink resolved from the step status | Overrides the status-driven ink. |
| `onclick` | `(event: MouseEvent & { currentTarget: HTMLButtonElement }) => void` | `—` | Runs before activation; `preventDefault` keeps the step where it is. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the `button`; also handed to the root as the roving focus target. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the button. |
| `children` | `Snippet<[{ index; total; status; selected; locked }]>` | `—` | Custom label markup replacing `text`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## Stepper.Indicator

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `number` | `true \| false` | `true` | Prints the one-based ordinal when the step is neither complete nor in error. |
| `check` | `true \| false` | `true` | Swaps the ordinal for the `luCheck` glyph once a step is complete. |
| `text` | `string` | ordinal | Literal content of the bead, for letters or roman numerals. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | Root `indicatorSize` | Height ladder of this bead, combined with `square`. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | Root `indicatorShape` | Corner radius of this bead. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font size of the ordinal inside the bead. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the bead. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Replaces ordinal and glyph entirely, e.g. an `Icon` or an avatar. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## Stepper.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Explicit `aria-label`; without it the panel is labelled by its own trigger. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `vacant` | Panel recipe behind the step body. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius of the panel. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-none` | Inner padding of the panel. |
| `gap` | `— \| gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the panel's children. |
| `keepMounted` | `true \| false` | `true` | Keeps inactive panels in the DOM as `hidden`, so form state survives navigation. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the panel, when it is mounted. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the panel. |
| `children` | `Snippet<[{ index; total; status; selected; locked }]>` | `—` | Body of this step. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
