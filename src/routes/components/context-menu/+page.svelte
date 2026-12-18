<script lang="ts">
	import { axisProp, ContextMenu, demoValues, hasDemo } from '#lib';

	let last = $state('none');
	const items = [
		{ label: 'Copy', onSelect: () => (last = 'copy') },
		{ label: 'Paste', onSelect: () => (last = 'paste') },
		{ label: 'Select all', disabled: true },
		{ label: 'Clear', destructive: true, onSelect: () => (last = 'clear') }
	];
</script>

<h2 class="page-title text-xl">ContextMenu</h2>
<div class="box gap-lg">
	{#if hasDemo('context-menu', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-sm">
				{#each demoValues('context-menu', 'surface') as surface (surface)}
					<div class="measure-xs">
						<ContextMenu {items} {...axisProp('context-menu', 'surface', surface)}>
							<span>Right-click ({surface})</span>
						</ContextMenu>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('context-menu', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm">
				{#each demoValues('context-menu', 'shape') as shape (shape)}
					<div class="measure-xs">
						<ContextMenu {items} {...axisProp('context-menu', 'shape', shape)}>
							<span>Right-click ({shape})</span>
						</ContextMenu>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('context-menu', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">item sizes</span>
			<div class="row wrap gap-sm">
				{#each demoValues('context-menu', 'size') as size (size)}
					<div class="measure-xs">
						<ContextMenu {items} {...axisProp('context-menu', 'size', size)}>
							<span>Right-click ({size})</span>
						</ContextMenu>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	<p class="text-muted text-sm">Last action: {last}</p>
</div>
