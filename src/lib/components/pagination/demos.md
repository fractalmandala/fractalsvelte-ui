# Pagination demos

Every entry is one `PreviewStage` on `/components/pagination`, tagged `demo="<id>"`.

- `basic` — default zero-boilerplate page bar with live range summary (`Showing X–Y of count`).

```svelte
<script>
	import { Pagination } from '@fractaldesign/fractalsvelte-ui/pagination';
	let page = $state(1);
	const total = 120;
	const perPage = 10;
	const rangeStart = $derived((page - 1) * perPage + 1);
	const rangeEnd = $derived(Math.min(total, page * perPage));
</script>

<Pagination.Root count={total} perPage={perPage} bind:page={page} />
<span>Showing {rangeStart}–{rangeEnd} of {total} (page {page})</span>
```

- `sibling-count` — comparing `siblingCount={0}` and `siblingCount={2}` ellipsis windows.

```svelte
<script>
	import { Pagination } from '@fractaldesign/fractalsvelte-ui/pagination';
	let compactPage = $state(6);
	let widePage = $state(6);
</script>

<Pagination.Root count={150} perPage={10} siblingCount={0} bind:page={compactPage} />
<Pagination.Root count={150} perPage={10} siblingCount={2} bind:page={widePage} />
```

- `custom-layout` — custom Prev/Next text labels and explicit page buttons via the `children` snippet.

```svelte
<script>
	import { Pagination } from '@fractaldesign/fractalsvelte-ui/pagination';
	let page = $state(3);
</script>

<Pagination.Root count={96} perPage={8} bind:page={page}>
	{#snippet children({ pages, range, currentPage })}
		<Pagination.PrevButton>Previous</Pagination.PrevButton>
		{#each pages as item (item.key)}
			{#if item.type === 'page'}
				<Pagination.Page page={item} />
			{/if}
		{/each}
		<Pagination.NextButton>Next</Pagination.NextButton>
		<span>Page {currentPage} · items {range.start + 1}–{range.end}</span>
	{/snippet}
</Pagination.Root>
```

- `compact-and-boundaries` — disabled Prev/Next boundary enforcement on first and last pages.

```svelte
<script>
	import { Pagination } from '@fractaldesign/fractalsvelte-ui/pagination';
	let firstPage = $state(1);
	let lastPage = $state(8);
</script>

<Pagination.Root count={80} perPage={10} bind:page={firstPage} />
<Pagination.Root count={80} perPage={10} bind:page={lastPage} />
```
