<script lang="ts">
	import { axisProp, demoValues, hasDemo, Slider } from '#lib';

	let volume = $state(30);
	let disabledValue = $state(60);
</script>

<h2 class="page-title text-xl">Slider</h2>
<div class="box gap-md">
	{#if hasDemo('slider', 'usage')}
		<div class="box gap-sm">
			<Slider bind:value={volume} label="Volume" />
			<p class="text-muted text-sm">Volume: {volume}</p>
			<Slider bind:value={disabledValue} label="Disabled" disabled />
		</div>
	{/if}
	{#if hasDemo('slider', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-md">
				{#each demoValues('slider', 'size') as size (size)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{size}</span>
						<Slider value={50} {...axisProp('slider', 'size', size)} label={size} />
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
