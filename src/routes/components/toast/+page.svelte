<script lang="ts">
	import { axisProp, Button, demoValues, hasDemo, toasts } from '#lib';
</script>

<h2 class="page-title text-xl">Toast</h2>
<div class="box gap-lg">
	{#if hasDemo('toast', 'tone')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">tones</span>
			<div class="row wrap gap-sm">
				{#each demoValues('toast', 'tone') as tone (tone)}
					<Button
						{...axisProp('button', 'variant', tone)}
						{...axisProp('button', 'size', 'h-md')}
						onclick={() =>
							toasts.show({
								title: `${tone} notification`,
								description: `Triggered a ${tone} toast.`,
								tone
							})}
					>
						{tone}
					</Button>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('toast', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-sm">
				{#each demoValues('toast', 'surface') as surface (surface)}
					<Button
						{...axisProp('button', 'variant', 'outline')}
						{...axisProp('button', 'size', 'h-md')}
						onclick={() =>
							toasts.show({
								title: `${surface} surface`,
								description: `Toast rendered with ${surface}.`,
								tone: 'neutral',
								surface
							})}
					>
						{surface}
					</Button>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('toast', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm">
				{#each demoValues('toast', 'shape') as shape (shape)}
					<Button
						{...axisProp('button', 'variant', 'outline')}
						{...axisProp('button', 'size', 'h-md')}
						onclick={() =>
							toasts.show({
								title: `${shape} shape`,
								description: `Toast rendered with ${shape}.`,
								tone: 'info',
								shape
							})}
					>
						{shape}
					</Button>
				{/each}
			</div>
		</div>
	{/if}
</div>
