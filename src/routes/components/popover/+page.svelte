<script lang="ts">
	import { axisProp, Button, demoValues, hasDemo, Popover } from '#lib';
</script>

<h2 class="page-title text-xl">Popover</h2>
<div class="box gap-lg">
	{#if hasDemo('popover', 'placement')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">placements</span>
			<div class="row wrap gap-sm">
				{#each demoValues('popover', 'placement') as placement (placement)}
					<Popover {...axisProp('popover', 'placement', placement)} title={placement}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{placement}
							</Button>
						{/snippet}
						<p>Placed at {placement}.</p>
					</Popover>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('popover', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-sm">
				{#each demoValues('popover', 'surface') as surface (surface)}
					<Popover {...axisProp('popover', 'surface', surface)} title={`Share link (${surface})`}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{surface}
							</Button>
						{/snippet}
						<p>Anyone with this link can view the document.</p>
					</Popover>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('popover', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm">
				{#each demoValues('popover', 'shape') as shape (shape)}
					<Popover {...axisProp('popover', 'shape', shape)} title={`Share link (${shape})`}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{shape}
							</Button>
						{/snippet}
						<p>Popover with the {shape} shape.</p>
					</Popover>
				{/each}
			</div>
		</div>
	{/if}
</div>
