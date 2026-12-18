<script lang="ts">
	import { axisProp, demoValues, hasDemo, Table } from '#lib';
	import type { TableColumn } from '#lib';

	const columns: TableColumn[] = [
		{ key: 'name', label: 'Name' },
		{ key: 'role', label: 'Role' },
		{ key: 'projects', label: 'Projects', align: 'end' }
	];
	const rows = [
		{ name: 'Ada Lovelace', role: 'Engineer', projects: 4 },
		{ name: 'Grace Hopper', role: 'Admiral', projects: 12 },
		{ name: 'Alan Turing', role: 'Researcher', projects: 7 }
	];
</script>

<h2 class="page-title text-xl">Table</h2>
<div class="box gap-lg">
	{#if hasDemo('table', 'surface')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">surfaces</span>
			{#each demoValues('table', 'surface') as surface (surface)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{surface}</span>
					<Table {columns} {rows} {...axisProp('table', 'surface', surface)} caption={`Team members (${surface})`} />
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('table', 'shape')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">shapes</span>
			{#each demoValues('table', 'shape') as shape (shape)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{shape}</span>
					<Table {columns} {rows} {...axisProp('table', 'shape', shape)} caption={`Team members (${shape})`} />
				</div>
			{/each}
		</div>
	{/if}
</div>
