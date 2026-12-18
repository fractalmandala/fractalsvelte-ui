<script lang="ts">
	import { axisProp, Button, demoValues, hasDemo, Tooltip } from '#lib';
</script>

<h2 class="page-title text-xl">Tooltip</h2>
<div class="box gap-lg">
	{#if hasDemo('tooltip', 'placement')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">placements</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('tooltip', 'placement') as placement (placement)}
					<Tooltip text={`Tooltip at ${placement}`} {...axisProp('tooltip', 'placement', placement)}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{placement}
							</Button>
						{/snippet}
					</Tooltip>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('tooltip', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('tooltip', 'surface') as surface (surface)}
					<Tooltip text={`Surface: ${surface}`} {...axisProp('tooltip', 'surface', surface)}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{surface}
							</Button>
						{/snippet}
					</Tooltip>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('tooltip', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('tooltip', 'shape') as shape (shape)}
					<Tooltip text={`Shape: ${shape}`} {...axisProp('tooltip', 'shape', shape)}>
						{#snippet trigger(props)}
							<Button {...props} {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								{shape}
							</Button>
						{/snippet}
					</Tooltip>
				{/each}
			</div>
		</div>
	{/if}
</div>
