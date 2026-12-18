<script lang="ts">
	import { axisProp, demoValues, hasDemo, Tabs } from '#lib';

	const items = [
		{ value: 'overview', label: 'Overview' },
		{ value: 'usage', label: 'Usage' },
		{ value: 'notes', label: 'Notes' }
	];
	let value = $state('overview');
</script>

<h2 class="page-title text-xl">Tabs</h2>
<div class="box gap-lg">
	{#if hasDemo('tabs', 'usage')}
		<Tabs {items} bind:value label="Sections">
			{#snippet children(tab)}
				<p class="text-sm">Content for <strong>{tab}</strong>.</p>
			{/snippet}
		</Tabs>
	{/if}

	{#if hasDemo('tabs', 'surface')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">surfaces</span>
			{#each demoValues('tabs', 'surface') as surface (surface)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{surface}</span>
					<Tabs {items} {...axisProp('tabs', 'surface', surface)} label={surface}>
						{#snippet children(tab)}
							<p class="text-sm">{surface} · {tab}</p>
						{/snippet}
					</Tabs>
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('tabs', 'variant')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">variants</span>
			{#each demoValues('tabs', 'variant') as variant (variant)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{variant}</span>
					<Tabs {items} {...axisProp('tabs', 'variant', variant)} label={variant}>
						{#snippet children(tab)}
							<p class="text-sm">{variant} · {tab}</p>
						{/snippet}
					</Tabs>
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('tabs', 'size')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">sizes</span>
			{#each demoValues('tabs', 'size') as size (size)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{size}</span>
					<Tabs {items} {...axisProp('tabs', 'size', size)} label={size}>
						{#snippet children(tab)}
							<p class="text-sm">{size} · {tab}</p>
						{/snippet}
					</Tabs>
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('tabs', 'shape')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">shapes</span>
			{#each demoValues('tabs', 'shape') as shape (shape)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{shape}</span>
					<Tabs {items} {...axisProp('tabs', 'shape', shape)} label={shape}>
						{#snippet children(tab)}
							<p class="text-sm">{shape} · {tab}</p>
						{/snippet}
					</Tabs>
				</div>
			{/each}
		</div>
	{/if}
</div>
