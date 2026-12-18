<script lang="ts">
	import { axisProp, Checkbox, demoValues, hasDemo } from '#lib';

	let accepted = $state(false);
</script>

<h2 class="page-title text-xl">Checkbox</h2>
<div class="box gap-md">
	{#if hasDemo('checkbox', 'states')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">states</span>
			<div class="box gap-sm">
				<Checkbox label="Unchecked" />
				<Checkbox label="Checked" checked={true} />
				<Checkbox label="Disabled" disabled />
				<Checkbox label="Bound" bind:checked={accepted} />
				<p class="text-muted text-sm">Value: {accepted ? 'checked' : 'unchecked'}</p>
			</div>
		</div>
	{/if}
	{#if hasDemo('checkbox', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="row wrap gap-md ycenter">
				{#each demoValues('checkbox', 'size') as size (size)}
					<Checkbox {...axisProp('checkbox', 'size', size)} checked={true} label={size} />
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('checkbox', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md ycenter">
				{#each demoValues('checkbox', 'shape') as shape (shape)}
					<Checkbox {...axisProp('checkbox', 'shape', shape)} checked={true} label={shape} />
				{/each}
			</div>
		</div>
	{/if}
</div>
