<script lang="ts">
	import { axisProp, demoValues, hasDemo, ToggleGroup } from '#lib';

	let align = $state('left');
	let marks = $state<string[]>(['bold']);
	const alignItems = [
		{ value: 'left', label: 'Left' },
		{ value: 'center', label: 'Center' },
		{ value: 'right', label: 'Right' }
	];
	const markItems = [
		{ value: 'bold', label: 'Bold' },
		{ value: 'italic', label: 'Italic' },
		{ value: 'underline', label: 'Underline' }
	];
</script>

<h2 class="page-title text-xl">ToggleGroup</h2>
<div class="box gap-lg">
	{#if hasDemo('toggle-group', 'usage')}
		<div class="box gap-sm">
			<ToggleGroup items={alignItems} bind:value={align} label="Alignment" />
			<p class="text-muted text-sm">Single: {align}</p>
			<ToggleGroup items={markItems} multiple bind:value={marks} label="Marks" />
			<p class="text-muted text-sm">Multiple: {marks.join(', ') || 'none'}</p>
		</div>
	{/if}

	{#if hasDemo('toggle-group', 'variant')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">variants</span>
			{#each demoValues('toggle-group', 'variant') as variant (variant)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{variant}</span>
					<ToggleGroup items={alignItems} value="left" {...axisProp('toggle-group', 'variant', variant)} label={variant} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('toggle-group', 'size')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">sizes</span>
			{#each demoValues('toggle-group', 'size') as size (size)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{size}</span>
					<ToggleGroup items={alignItems} value="left" {...axisProp('toggle-group', 'size', size)} label={size} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('toggle-group', 'shape')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">shapes</span>
			{#each demoValues('toggle-group', 'shape') as shape (shape)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{shape}</span>
					<ToggleGroup items={alignItems} value="left" {...axisProp('toggle-group', 'shape', shape)} label={shape} />
				</div>
			{/each}
		</div>
	{/if}
</div>
