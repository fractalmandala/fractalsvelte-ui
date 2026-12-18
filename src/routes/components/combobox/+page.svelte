<script lang="ts">
	import { axisProp, Combobox, demoValues, hasDemo } from '#lib';

	let fruit = $state('');
	const items = [
		{ value: 'apple', label: 'Apple' },
		{ value: 'apricot', label: 'Apricot' },
		{ value: 'banana', label: 'Banana' },
		{ value: 'blackberry', label: 'Blackberry' },
		{ value: 'cherry', label: 'Cherry' },
		{ value: 'fig', label: 'Fig' }
	];
</script>

<h2 class="page-title text-xl">Combobox</h2>
<div class="box gap-lg">
	{#if hasDemo('combobox', 'usage')}
		<div class="box gap-xs">
			<Combobox {items} bind:value={fruit} label="Fruit" placeholder="Search fruit…" />
			<p class="text-muted text-sm">Selected: {fruit || 'none'}</p>
		</div>
	{/if}

	{#if hasDemo('combobox', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-sm">
				{#each demoValues('combobox', 'size') as size (size)}
					<Combobox {items} {...axisProp('combobox', 'size', size)} label={size} placeholder={size} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('combobox', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('combobox', 'shape') as shape (shape)}
					<Combobox {items} {...axisProp('combobox', 'shape', shape)} label={shape} placeholder={shape} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('combobox', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces (menu)</span>
			<div class="box gap-sm">
				{#each demoValues('combobox', 'surface') as surface (surface)}
					<Combobox {items} {...axisProp('combobox', 'surface', surface)} label={surface} placeholder={surface} />
				{/each}
			</div>
		</div>
	{/if}
</div>
