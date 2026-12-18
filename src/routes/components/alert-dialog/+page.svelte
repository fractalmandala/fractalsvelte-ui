<script lang="ts">
	import { AlertDialog, axisProp, Button, demoValues, hasDemo } from '#lib';

	let deleted = $state(false);
</script>

<h2 class="page-title text-xl">AlertDialog</h2>
<div class="box gap-lg">
	{#if hasDemo('alert-dialog', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-sm">
				{#each demoValues('alert-dialog', 'surface') as surface (surface)}
					<AlertDialog
						{...axisProp('alert-dialog', 'surface', surface)}
						title={`Delete project? (${surface})`}
						description="This cannot be undone. All files in the project will be removed."
						actionLabel="Delete"
						onAction={() => (deleted = true)}
					>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{surface}
							</Button>
						{/snippet}
					</AlertDialog>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('alert-dialog', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm">
				{#each demoValues('alert-dialog', 'shape') as shape (shape)}
					<AlertDialog
						{...axisProp('alert-dialog', 'shape', shape)}
						title={`Delete project? (${shape})`}
						description="This cannot be undone. All files in the project will be removed."
						actionLabel="Delete"
						onAction={() => (deleted = true)}
					>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{shape}
							</Button>
						{/snippet}
					</AlertDialog>
				{/each}
			</div>
		</div>
	{/if}

	<p class="text-muted text-sm">Deleted: {deleted ? 'yes' : 'no'}</p>
</div>
