<script lang="ts">
	import { axisProp, Button, demoValues, Dialog, hasDemo, Input } from '#lib';

	let name = $state('');
</script>

<h2 class="page-title text-xl">Dialog</h2>
<div class="box gap-lg">
	{#if hasDemo('dialog', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-sm">
				{#each demoValues('dialog', 'surface') as surface (surface)}
					<Dialog
						{...axisProp('dialog', 'surface', surface)}
						title={`Dialog (${surface})`}
						description="Focus stays inside until the dialog closes."
					>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{surface}
							</Button>
						{/snippet}
						<Input bind:value={name} placeholder="Project name" aria-label="Project name" />
						<p class="text-secondary" data-text-size="text-sm">Name: {name || '—'}</p>
					</Dialog>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('dialog', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm">
				{#each demoValues('dialog', 'shape') as shape (shape)}
					<Dialog
						{...axisProp('dialog', 'shape', shape)}
						title={`Dialog (${shape})`}
						description="Focus stays inside until the dialog closes."
					>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{shape}
							</Button>
						{/snippet}
						<p>Dialog with the {shape} shape.</p>
					</Dialog>
				{/each}
			</div>
		</div>
	{/if}
</div>
