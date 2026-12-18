<script lang="ts">
	import { axisProp, demoValues, hasDemo, Toggle } from '#lib';

	let bold = $state(false);
</script>

<h2 class="page-title text-xl">Toggle</h2>
<div class="box gap-md">
	{#if hasDemo('toggle', 'states')}
		<div class="row wrap gap-sm ycenter">
			<Toggle bind:pressed={bold}><strong>B</strong></Toggle>
			<Toggle pressed={true}>Pressed</Toggle>
			<Toggle disabled>Disabled</Toggle>
			<span class="text-muted text-sm">Bold: {bold ? 'on' : 'off'}</span>
		</div>
	{/if}
	{#if hasDemo('toggle', 'variant')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">variants</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('toggle', 'variant') as variant (variant)}
					<Toggle {...axisProp('toggle', 'variant', variant)}>{variant}</Toggle>
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('toggle', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('toggle', 'size') as size (size)}
					<Toggle {...axisProp('toggle', 'size', size)}>{size}</Toggle>
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('toggle', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('toggle', 'shape') as shape (shape)}
					<Toggle {...axisProp('toggle', 'shape', shape)}>{shape}</Toggle>
				{/each}
			</div>
		</div>
	{/if}
</div>
