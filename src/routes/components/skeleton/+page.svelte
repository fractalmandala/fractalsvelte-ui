<script lang="ts">
	import { axisProp, demoValues, hasDemo, Skeleton } from '#lib';

</script>

<h2 class="page-title text-xl">Skeleton</h2>
<div class="box gap-md">
	{#if hasDemo('skeleton', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-sm">
				{#each demoValues('skeleton', 'size') as size (size)}
					<Skeleton {...axisProp('skeleton', 'size', size)} />
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('skeleton', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('skeleton', 'shape') as shape (shape)}
					<Skeleton {...axisProp('skeleton', 'size', 'h-md')} {...axisProp('skeleton', 'shape', shape)} />
				{/each}
			</div>
		</div>
	{/if}
</div>
