<script lang="ts">
	import { axisProp, demoValues, hasDemo, Kbd } from '#lib';

</script>

<h2 class="page-title text-xl">Kbd</h2>
<div class="box gap-md">
	{#if hasDemo('kbd', 'usage')}
		<div class="row gap-sm ycenter">
			<Kbd>⌘</Kbd>
			<Kbd>K</Kbd>
			<span class="text-sm">Open command palette</span>
		</div>
	{/if}
	{#if hasDemo('kbd', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('kbd', 'surface') as surface (surface)}
					<Kbd {...axisProp('kbd', 'surface', surface)}>{surface}</Kbd>
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('kbd', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('kbd', 'size') as size (size)}
					<Kbd {...axisProp('kbd', 'size', size)}>{size}</Kbd>
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('kbd', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('kbd', 'shape') as shape (shape)}
					<Kbd {...axisProp('kbd', 'size', 'h-md')} {...axisProp('kbd', 'shape', shape)}>{shape}</Kbd>
				{/each}
			</div>
		</div>
	{/if}
</div>
