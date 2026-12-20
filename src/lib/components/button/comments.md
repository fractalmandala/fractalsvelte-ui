# button comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## ButtonGroup.svelte

- `orientation`: Layout direction of grouped buttons. @default 'horizontal'
- `gap`: Gap between grouped buttons. @default 'gap-sm'
- `class`: Additional Fractalstyler classes merged last.
- `children`: Grouped button elements.

## ButtonRoot.svelte

- `href`: Destination URL. When provided, renders an anchor element instead of a button.
- `type`: Native button type (ignored when href is set). @default 'button'
- `disabled`: Disables the control.
- `ref`: Bindable DOM element reference.
- `onclick`: Click handler; returning a Promise automatically drives pending state.
- `children`: Button contents.
