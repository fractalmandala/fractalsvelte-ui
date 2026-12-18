<script lang="ts">
	import { axisProp, demoValues, hasDemo, Select } from '#lib';

	let fruit = $state('');
	const items = [
		{ value: 'apple', label: 'Apple' },
		{ value: 'pear', label: 'Pear' },
		{ value: 'plum', label: 'Plum', disabled: true },
		{ value: 'fig', label: 'Fig' }
	];
</script>

<h2 class="page-title text-xl">Select</h2>
<div class="box gap-lg">
	{#if hasDemo('select', 'usage')}
		<div class="box gap-xs">
			<Select {items} bind:value={fruit} placeholder="Choose a fruit" label="Fruit" name="fruit" />
			<p class="text-muted text-sm">Selected: {fruit || 'none'}</p>
		</div>
	{/if}

	{#if hasDemo('select', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-sm">
				{#each demoValues('select', 'size') as size (size)}
					<Select {items} {...axisProp('select', 'size', size)} placeholder={size} label={size} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('select', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('select', 'shape') as shape (shape)}
					<Select {items} {...axisProp('select', 'shape', shape)} placeholder={shape} label={shape} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('select', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces (menu)</span>
			<div class="box gap-sm">
				{#each demoValues('select', 'surface') as surface (surface)}
					<Select {items} {...axisProp('select', 'surface', surface)} placeholder={surface} label={surface} />
				{/each}
			</div>
		</div>
	{/if}
</div>
