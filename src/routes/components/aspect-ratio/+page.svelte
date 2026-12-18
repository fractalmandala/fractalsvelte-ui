<script lang="ts">
	import { AspectRatio, axisProp, demoValues, hasDemo } from '#lib';

	const ratios = ['16-9', '4-3', '1-1'] as const;
</script>

<h2 class="page-title text-xl">AspectRatio</h2>
<div class="box gap-lg">
	{#if hasDemo('aspect-ratio', 'ratio')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">ratios</span>
			<div class="row wrap gap-md">
				{#each ratios as ratio (ratio)}
					<div class="measure-xs">
						<AspectRatio {ratio}><span class="text-sm">{ratio}</span></AspectRatio>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('aspect-ratio', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-md">
				{#each demoValues('aspect-ratio', 'surface') as surface (surface)}
					<div class="measure-xs">
						<AspectRatio ratio="16-9" {...axisProp('aspect-ratio', 'surface', surface)}>
							<span class="text-sm">{surface}</span>
						</AspectRatio>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('aspect-ratio', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md">
				{#each demoValues('aspect-ratio', 'shape') as shape (shape)}
					<div class="measure-xs">
						<AspectRatio ratio="16-9" {...axisProp('aspect-ratio', 'shape', shape)}>
							<span class="text-sm">{shape}</span>
						</AspectRatio>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
