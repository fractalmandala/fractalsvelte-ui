<script lang="ts">
	import { axisProp, demoValues, hasDemo, Menubar, toasts } from '#lib';

	const menus = [
		{
			label: 'File',
			items: [
				{ label: 'New file', onSelect: () => toasts.show({ title: 'New file created', tone: 'success' }) },
				{ label: 'Open…', onSelect: () => toasts.show({ title: 'Open', tone: 'info' }) },
				{ label: 'Close window', destructive: true, onSelect: () => toasts.show({ title: 'Closed', tone: 'warning' }) }
			]
		},
		{
			label: 'Edit',
			items: [
				{ label: 'Undo', onSelect: () => toasts.show({ title: 'Undone', tone: 'info' }) },
				{ label: 'Redo', disabled: true }
			]
		},
		{
			label: 'View',
			items: [{ label: 'Zoom in' }, { label: 'Zoom out' }]
		}
	];
</script>

<h2 class="page-title text-xl">Menubar</h2>
<div class="box gap-lg">
	{#if hasDemo('menubar', 'surface')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">surfaces</span>
			{#each demoValues('menubar', 'surface') as surface (surface)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{surface}</span>
					<Menubar {menus} {...axisProp('menubar', 'surface', surface)} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('menubar', 'variant')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">variants</span>
			{#each demoValues('menubar', 'variant') as variant (variant)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{variant}</span>
					<Menubar {menus} {...axisProp('menubar', 'variant', variant)} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('menubar', 'size')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">sizes</span>
			{#each demoValues('menubar', 'size') as size (size)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{size}</span>
					<Menubar {menus} {...axisProp('menubar', 'size', size)} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('menubar', 'shape')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">shapes</span>
			{#each demoValues('menubar', 'shape') as shape (shape)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{shape}</span>
					<Menubar {menus} {...axisProp('menubar', 'shape', shape)} />
				</div>
			{/each}
		</div>
	{/if}
</div>
