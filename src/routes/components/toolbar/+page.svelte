<script lang="ts">
	import { axisProp, demoValues, hasDemo, toasts, Toolbar, ToolbarButton, ToolbarGroup } from '#lib';

	let align = $state('left');
	const alignItems = [
		{ value: 'left', label: 'Left' },
		{ value: 'center', label: 'Center' },
		{ value: 'right', label: 'Right' }
	];
</script>

<h2 class="page-title text-xl">Toolbar</h2>
<div class="box gap-lg">
	{#if hasDemo('toolbar', 'usage')}
		<div class="box gap-xs">
			<Toolbar label="Document tools">
				<ToolbarButton onclick={() => toasts.show({ title: 'Saved', tone: 'success' })}>Save</ToolbarButton>
				<ToolbarButton onclick={() => toasts.show({ title: 'Exported', tone: 'info' })}>Export</ToolbarButton>
				<ToolbarGroup items={alignItems} bind:value={align} label="Alignment" />
			</Toolbar>
			<p class="text-muted text-sm">Alignment: {align}</p>
		</div>
	{/if}

	{#if hasDemo('toolbar', 'orientation')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">orientations</span>
			<div class="row wrap gap-md">
				{#each demoValues('toolbar', 'orientation') as orientation (orientation)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{orientation}</span>
						<Toolbar {...axisProp('toolbar', 'orientation', orientation)} label={orientation}>
							<ToolbarButton>Cut</ToolbarButton>
							<ToolbarButton>Copy</ToolbarButton>
							<ToolbarButton>Paste</ToolbarButton>
						</Toolbar>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('toolbar', 'surface')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">surfaces</span>
			{#each demoValues('toolbar', 'surface') as surface (surface)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{surface}</span>
					<Toolbar {...axisProp('toolbar', 'surface', surface)} label={surface}>
						<ToolbarButton>Cut</ToolbarButton>
						<ToolbarButton>Copy</ToolbarButton>
						<ToolbarButton>Paste</ToolbarButton>
					</Toolbar>
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('toolbar', 'variant')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">button variants</span>
			{#each demoValues('toolbar', 'variant') as variant (variant)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{variant}</span>
					<Toolbar label={variant}>
						<ToolbarButton {...axisProp('toolbar-button', 'variant', variant)}>Cut</ToolbarButton>
						<ToolbarButton {...axisProp('toolbar-button', 'variant', variant)}>Copy</ToolbarButton>
					</Toolbar>
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('toolbar', 'size')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">sizes</span>
			{#each demoValues('toolbar', 'size') as size (size)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{size}</span>
					<Toolbar label={size}>
						<ToolbarButton {...axisProp('toolbar-button', 'size', size)}>Cut</ToolbarButton>
						<ToolbarButton {...axisProp('toolbar-button', 'size', size)}>Copy</ToolbarButton>
						<ToolbarGroup items={alignItems} value="left" {...axisProp('toolbar-group', 'size', size)} label={size} />
					</Toolbar>
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('toolbar', 'shape')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">shapes</span>
			{#each demoValues('toolbar', 'shape') as shape (shape)}
				<div class="box gap-xs">
					<span class="text-muted text-xs">{shape}</span>
					<Toolbar {...axisProp('toolbar', 'shape', shape)} label={shape}>
						<ToolbarButton {...axisProp('toolbar-button', 'shape', shape)}>Cut</ToolbarButton>
						<ToolbarButton {...axisProp('toolbar-button', 'shape', shape)}>Copy</ToolbarButton>
					</Toolbar>
				</div>
			{/each}
		</div>
	{/if}
</div>
