<script lang="ts">
	import { axisProp, Button, demoValues, hasDemo, Sheet } from '#lib';
</script>

<h2 class="page-title text-xl">Sheet</h2>
<div class="box gap-lg">
	{#if hasDemo('sheet', 'side')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sides</span>
			<div class="row wrap gap-sm">
				{#each demoValues('sheet', 'side') as side (side)}
					<Sheet {...axisProp('sheet', 'side', side)} title={`Sheet (${side})`} description={`Docked to the ${side}.`}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{side}
							</Button>
						{/snippet}
						<p>Sheet content goes here.</p>
					</Sheet>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('sheet', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-sm">
				{#each demoValues('sheet', 'surface') as surface (surface)}
					<Sheet {...axisProp('sheet', 'surface', surface)} title={`Sheet (${surface})`} description={`Surface: ${surface}.`}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{surface}
							</Button>
						{/snippet}
						<p>Sheet with the {surface} surface.</p>
					</Sheet>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('sheet', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm">
				{#each demoValues('sheet', 'shape') as shape (shape)}
					<Sheet {...axisProp('sheet', 'shape', shape)} title={`Sheet (${shape})`} description={`Shape: ${shape}.`}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{shape}
							</Button>
						{/snippet}
						<p>Sheet with the {shape} shape.</p>
					</Sheet>
				{/each}
			</div>
		</div>
	{/if}
</div>
