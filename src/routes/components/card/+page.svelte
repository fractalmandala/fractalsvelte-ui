<script lang="ts">
	import { axisProp, Button, Card, demoValues, hasDemo } from '#lib';
</script>

<h2 class="page-title text-xl">Card</h2>
<div class="box gap-md">
	{#if hasDemo('card', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-md">
				{#each demoValues('card', 'surface') as surface (surface)}
					<Card
						{...axisProp('card', 'surface', surface)}
						title={surface}
						description={`Card using the ${surface} surface.`}
					>
						{#snippet footer()}
							<Button {...axisProp('button', 'variant', 'outline')} {...axisProp('button', 'size', 'h-md')}>
								Open
							</Button>
						{/snippet}
					</Card>
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('card', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md">
				{#each demoValues('card', 'shape') as shape (shape)}
					<Card
						{...axisProp('card', 'surface', 'outlined')}
						{...axisProp('card', 'shape', shape)}
						title={shape}
					>
						<p class="text-sm">Shape: {shape}</p>
					</Card>
				{/each}
			</div>
		</div>
	{/if}
</div>
