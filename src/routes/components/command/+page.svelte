<script lang="ts">
	import { axisProp, Command, demoValues, hasDemo } from '#lib';

	let last = $state('none');
	const groups = [
		{
			heading: 'Suggestions',
			items: [
				{ value: 'calendar', label: 'Open calendar', keywords: ['date'], onSelect: () => (last = 'calendar') },
				{ value: 'table', label: 'Open table', onSelect: () => (last = 'table') }
			]
		},
		{
			heading: 'Settings',
			items: [
				{ value: 'theme', label: 'Toggle theme', keywords: ['dark', 'light'], onSelect: () => (last = 'theme') },
				{ value: 'shortcuts', label: 'Keyboard shortcuts', onSelect: () => (last = 'shortcuts') }
			]
		}
	];
	const compact = [
		{
			heading: 'Actions',
			items: [
				{ value: 'open', label: 'Open file' },
				{ value: 'save', label: 'Save file' }
			]
		}
	];
</script>

<h2 class="page-title text-xl">Command</h2>
<div class="box gap-lg">
	{#if hasDemo('command', 'usage')}
		<div class="box gap-xs">
			<Command {groups} />
			<p class="text-muted text-sm">Last command: {last}</p>
		</div>
	{/if}

	{#if hasDemo('command', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-md">
				{#each demoValues('command', 'surface') as surface (surface)}
					<div class="box gap-xs measure-xs">
						<span class="text-muted text-xs">{surface}</span>
						<Command groups={compact} {...axisProp('command', 'surface', surface)} />
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('command', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md">
				{#each demoValues('command', 'shape') as shape (shape)}
					<div class="box gap-xs measure-xs">
						<span class="text-muted text-xs">{shape}</span>
						<Command groups={compact} {...axisProp('command', 'shape', shape)} />
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('command', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">item sizes</span>
			<div class="row wrap gap-md">
				{#each demoValues('command', 'size') as size (size)}
					<div class="box gap-xs measure-xs">
						<span class="text-muted text-xs">{size}</span>
						<Command groups={compact} {...axisProp('command', 'size', size)} />
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
