<script lang="ts">
	import { axisProp, demoValues, hasDemo, Progress, Slider } from '#lib';

	let amount = $state(40);
</script>

<h2 class="page-title text-xl">Progress</h2>
<div class="box gap-md">
	{#if hasDemo('progress', 'usage')}
		<div class="box gap-sm">
			<Progress value={amount} label="Bound" />
			<Slider bind:value={amount} label="Amount" />
			<p class="text-muted text-sm">Value: {amount}%</p>
		</div>
	{/if}
	{#if hasDemo('progress', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-sm">
				{#each demoValues('progress', 'size') as size (size)}
					<Progress value={60} {...axisProp('progress', 'size', size)} label={size} />
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('progress', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('progress', 'shape') as shape (shape)}
					<Progress
						value={60}
						{...axisProp('progress', 'size', 'h-sm')}
						{...axisProp('progress', 'shape', shape)}
						label={shape}
					/>
				{/each}
			</div>
		</div>
	{/if}
</div>
