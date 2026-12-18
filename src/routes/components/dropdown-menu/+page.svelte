<script lang="ts">
	import { axisProp, Button, demoValues, DropdownMenu, hasDemo, toasts } from '#lib';

	let last = $state('none');
	const items = [
		{ label: 'Rename', onSelect: () => (last = 'rename') },
		{ label: 'Duplicate', onSelect: () => (last = 'duplicate') },
		{ label: 'Archive', disabled: true },
		{ label: 'Delete', destructive: true, onSelect: () => toasts.show({ title: 'Deleted', tone: 'danger' }) }
	];
</script>

<h2 class="page-title text-xl">DropdownMenu</h2>
<div class="box gap-lg">
	{#if hasDemo('dropdown-menu', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-sm">
				{#each demoValues('dropdown-menu', 'surface') as surface (surface)}
					<DropdownMenu {items} {...axisProp('dropdown-menu', 'surface', surface)} menuLabel={surface}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{surface}
							</Button>
						{/snippet}
					</DropdownMenu>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('dropdown-menu', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm">
				{#each demoValues('dropdown-menu', 'shape') as shape (shape)}
					<DropdownMenu {items} {...axisProp('dropdown-menu', 'shape', shape)} menuLabel={shape}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{shape}
							</Button>
						{/snippet}
					</DropdownMenu>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('dropdown-menu', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">item sizes</span>
			<div class="row wrap gap-sm">
				{#each demoValues('dropdown-menu', 'size') as size (size)}
					<DropdownMenu {items} {...axisProp('dropdown-menu', 'size', size)} menuLabel={size}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{size}
							</Button>
						{/snippet}
					</DropdownMenu>
				{/each}
			</div>
		</div>
	{/if}

	<p class="text-muted text-sm">Last action: {last}</p>
</div>
