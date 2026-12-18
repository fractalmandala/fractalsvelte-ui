<script lang="ts">
	import { axisProp, demoValues, hasDemo, Pagination } from '#lib';

	let page = $state(3);
</script>

<h2 class="page-title text-xl">Pagination</h2>
<div class="box gap-lg">
	{#if hasDemo('pagination', 'usage')}
		<div class="box gap-xs">
			<Pagination count={100} perPage={10} bind:page />
			<p class="text-muted text-sm">Page: {page}</p>
		</div>
	{/if}

	{#if hasDemo('pagination', 'variant')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">variants</span>
			{#each demoValues('pagination', 'variant') as variant (variant)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{variant}</span>
					<Pagination count={50} perPage={10} page={2} {...axisProp('pagination', 'variant', variant)} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('pagination', 'size')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">sizes</span>
			{#each demoValues('pagination', 'size') as size (size)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{size}</span>
					<Pagination count={50} perPage={10} page={2} {...axisProp('pagination', 'size', size)} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('pagination', 'shape')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">shapes</span>
			{#each demoValues('pagination', 'shape') as shape (shape)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{shape}</span>
					<Pagination count={50} perPage={10} page={2} {...axisProp('pagination', 'shape', shape)} />
				</div>
			{/each}
		</div>
	{/if}
</div>
