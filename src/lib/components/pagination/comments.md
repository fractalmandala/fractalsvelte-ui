# pagination comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## context.ts

- Shares the current page number from `Pagination.Root` to its `Pagination.Page` items.

## PaginationNextButton.svelte

- Defaults to a compact `luChevronRight` icon button with `aria-label="Next page"` when `children` is omitted, or expands cleanly around custom label children.

## PaginationPage.svelte

- Button-styled page number control passing `{child} {children}` self-closing to `BitsPagination.Page` so Bits UI prints `{page.value}` automatically while Fractalstyler styles the active `[data-selected]` state.
- Bits UI marks the active page with `data-selected` only, so the item matching the root's current page also gets `aria-current="page"` for assistive tech.

## PaginationPrevButton.svelte

- Defaults to a compact `luChevronLeft` icon button with `aria-label="Previous page"` when `children` is omitted, or expands cleanly around custom label children.

## PaginationRoot.svelte

- Wraps `BitsPagination.Root` (`perPage = 10`, `siblingCount = 1`, `gap = 'gap-sm'`) and auto-renders Prev, Page, Ellipsis, and Next items unless a custom `children` snippet overrides the layout.
