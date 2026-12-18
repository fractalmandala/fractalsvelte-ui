<script lang="ts">
	import { axisProp, demoValues, hasDemo, RadioGroup } from '#lib';

	let plan = $state('pro');
	const items = [
		{ value: 'free', label: 'Free' },
		{ value: 'pro', label: 'Pro' },
		{ value: 'team', label: 'Team', disabled: true }
	];
	const pair = [
		{ value: 'a', label: 'Option A' },
		{ value: 'b', label: 'Option B' }
	];
</script>

<h2 class="page-title text-xl">RadioGroup</h2>
<div class="box gap-lg">
	{#if hasDemo('radio-group', 'usage')}
		<div class="box gap-xs">
			<RadioGroup {items} bind:value={plan} label="Plan" name="plan" />
			<p class="text-muted text-sm">Selected: {plan}</p>
		</div>
	{/if}

	{#if hasDemo('radio-group', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="row wrap gap-lg">
				{#each demoValues('radio-group', 'size') as size (size)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{size}</span>
						<RadioGroup
							items={pair}
							value="a"
							{...axisProp('radio-group', 'size', size)}
							label={size}
							name={`size-${size}`}
						/>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('radio-group', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-lg">
				{#each demoValues('radio-group', 'shape') as shape (shape)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{shape}</span>
						<RadioGroup
							items={pair}
							value="a"
							{...axisProp('radio-group', 'shape', shape)}
							label={shape}
							name={`shape-${shape}`}
						/>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
