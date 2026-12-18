<script lang="ts">
	import { axisProp, demoValues, hasDemo, Input } from '#lib';

	let name = $state('');
</script>

<h2 class="page-title text-xl">Input</h2>
<div class="box gap-md">
	{#if hasDemo('input', 'states')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">states</span>
			<div class="box gap-sm">
				<Input bind:value={name} placeholder="Type here" aria-label="Bound" />
				<Input placeholder="Disabled" disabled aria-label="Disabled" />
				<Input value="Invalid value" invalid aria-label="Invalid" />
				<p class="text-muted text-sm">Typed: {name || '—'}</p>
			</div>
		</div>
	{/if}
	{#if hasDemo('input', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-sm">
				{#each demoValues('input', 'size') as size (size)}
					<Input {...axisProp('input', 'size', size)} placeholder={size} aria-label={size} />
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('input', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('input', 'shape') as shape (shape)}
					<Input
						{...axisProp('input', 'size', 'h-lg')}
						{...axisProp('input', 'shape', shape)}
						placeholder={shape}
						aria-label={shape}
					/>
				{/each}
			</div>
		</div>
	{/if}
</div>
