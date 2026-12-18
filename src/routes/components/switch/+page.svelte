<script lang="ts">
	import { axisProp, demoValues, hasDemo, Switch } from '#lib';

	let enabled = $state(false);
</script>

<h2 class="page-title text-xl">Switch</h2>
<div class="box gap-md">
	{#if hasDemo('switch', 'states')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">states</span>
			<div class="box gap-sm">
				<Switch label="Off" />
				<Switch label="On" checked={true} />
				<Switch label="Disabled" disabled />
				<Switch label="Bound" bind:checked={enabled} />
				<p class="text-muted text-sm">Value: {enabled ? 'on' : 'off'}</p>
			</div>
		</div>
	{/if}
	{#if hasDemo('switch', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="row wrap gap-md ycenter">
				{#each demoValues('switch', 'size') as size (size)}
					<Switch {...axisProp('switch', 'size', size)} checked={true} label={size} />
				{/each}
			</div>
		</div>
	{/if}
</div>
