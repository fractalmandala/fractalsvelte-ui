<script lang="ts">
	import { axisProp, demoValues, hasDemo, LinkPreview } from '#lib';
</script>

<h2 class="page-title text-xl">LinkPreview</h2>
<div class="box gap-lg">
	{#if hasDemo('link-preview', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-md">
				{#each demoValues('link-preview', 'surface') as surface (surface)}
					<LinkPreview href="/components/button" {...axisProp('link-preview', 'surface', surface)}>
						{#snippet children()}{surface}{/snippet}
						{#snippet preview()}
							<strong>{surface}</strong> preview surface.
						{/snippet}
					</LinkPreview>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('link-preview', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md">
				{#each demoValues('link-preview', 'shape') as shape (shape)}
					<LinkPreview href="/components/button" {...axisProp('link-preview', 'shape', shape)}>
						{#snippet children()}{shape}{/snippet}
						{#snippet preview()}
							<strong>{shape}</strong> preview shape.
						{/snippet}
					</LinkPreview>
				{/each}
			</div>
		</div>
	{/if}
</div>
