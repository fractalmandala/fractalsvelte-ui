# scroll-area comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## ScrollAreaRoot.svelte

- `type`: Scrollbar visibility trigger (`'hover' | 'scroll' | 'auto' | 'always'`). @default 'hover'
- `class`: Additional Fractalstyler classes merged last.

## ScrollAreaViewport.svelte

- `class`: Additional Fractalstyler classes merged last. Applies `full` to match parent scroll area height and width.

## ScrollAreaScrollbar.svelte

- `orientation`: Scrollbar track orientation (`'horizontal' | 'vertical'`).
- `forceMount`: Keeps the scrollbar track mounted when hidden. @default false
- `children`: Optional custom thumb content; defaults to `<ScrollAreaThumb />`.
- `class`: Additional Fractalstyler classes merged last.

## ScrollAreaThumb.svelte

- `forceMount`: Keeps the draggable scrollbar thumb mounted when inactive. @default false
- `class`: Additional Fractalstyler classes merged last.

## ScrollAreaCorner.svelte

- `class`: Additional Fractalstyler classes merged last.
