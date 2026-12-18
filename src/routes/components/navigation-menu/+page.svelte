<script lang="ts">
	import { axisProp, demoValues, hasDemo, NavigationMenu } from '#lib';

	const sections = [
		{
			label: 'Products',
			links: [
				{ label: 'Components', href: '/components/button', description: 'Ready-made UI parts' },
				{ label: 'Styling', href: '/components/card', description: 'fractalstyler classes' }
			]
		},
		{ label: 'Docs', href: '/components/tabs' },
		{ label: 'About', href: '/components/dialog' }
	];
</script>

<h2 class="page-title text-xl">NavigationMenu</h2>
<div class="box gap-lg">
	{#if hasDemo('navigation-menu', 'variant')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">variants</span>
			{#each demoValues('navigation-menu', 'variant') as variant (variant)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{variant}</span>
					<NavigationMenu {sections} {...axisProp('navigation-menu', 'variant', variant)} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('navigation-menu', 'size')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">sizes</span>
			{#each demoValues('navigation-menu', 'size') as size (size)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{size}</span>
					<NavigationMenu {sections} {...axisProp('navigation-menu', 'size', size)} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('navigation-menu', 'shape')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">shapes</span>
			{#each demoValues('navigation-menu', 'shape') as shape (shape)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{shape}</span>
					<NavigationMenu {sections} {...axisProp('navigation-menu', 'shape', shape)} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('navigation-menu', 'surface')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">surfaces (dropdown)</span>
			{#each demoValues('navigation-menu', 'surface') as surface (surface)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{surface}</span>
					<NavigationMenu {sections} {...axisProp('navigation-menu', 'surface', surface)} />
				</div>
			{/each}
		</div>
	{/if}
</div>
