<script lang="ts">
	import { axisProp, demoValues, hasDemo, ScrollArea } from '#lib';

	const rows = Array.from({ length: 20 }, (_, i) => `Row ${i + 1}`);
</script>

<h2 class="page-title text-xl">ScrollArea</h2>
<div class="box gap-lg">
	{#if hasDemo('scroll-area', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-md">
				{#each demoValues('scroll-area', 'surface') as surface (surface)}
					<div class="box gap-xs measure-xs">
						<span class="text-muted text-xs">{surface}</span>
						<ScrollArea {...axisProp('scroll-area', 'surface', surface)} label={surface}>
							<ul class="box gap-xs">
								{#each rows as row (row)}
									<li class="text-sm">{row}</li>
								{/each}
							</ul>
						</ScrollArea>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('scroll-area', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md">
				{#each demoValues('scroll-area', 'shape') as shape (shape)}
					<div class="box gap-xs measure-xs">
						<span class="text-muted text-xs">{shape}</span>
						<ScrollArea {...axisProp('scroll-area', 'shape', shape)} label={shape}>
							<ul class="box gap-xs">
								{#each rows as row (row)}
									<li class="text-sm">{row}</li>
								{/each}
							</ul>
						</ScrollArea>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
