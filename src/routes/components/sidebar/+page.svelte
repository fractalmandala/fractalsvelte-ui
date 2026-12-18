<script lang="ts">
	import { axisProp, demoValues, hasDemo, Sidebar } from '#lib';

	const groups = [
		{
			label: 'Getting started',
			links: [
				{ label: 'Introduction', href: '/components/sidebar' },
				{ label: 'Installation', href: '/components/table' }
			]
		},
		{
			label: 'Components',
			links: [
				{ label: 'Button', href: '/components/button' },
				{ label: 'Card', href: '/components/card' }
			]
		}
	];
</script>

<h2 class="page-title text-xl">Sidebar</h2>
<div class="box gap-lg">
	{#if hasDemo('sidebar', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-md">
				{#each demoValues('sidebar', 'surface') as surface (surface)}
					<div class="box gap-xs measure-xs">
						<span class="text-muted text-xs">{surface}</span>
						<Sidebar {groups} {...axisProp('sidebar', 'surface', surface)} current="/components/card" />
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('sidebar', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md">
				{#each demoValues('sidebar', 'shape') as shape (shape)}
					<div class="box gap-xs measure-xs">
						<span class="text-muted text-xs">{shape}</span>
						<Sidebar {groups} {...axisProp('sidebar', 'shape', shape)} current="/components/card" />
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
