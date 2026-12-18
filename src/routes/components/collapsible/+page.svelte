<script lang="ts">
	import { axisProp, Collapsible, demoValues, hasDemo } from '#lib';

	let open = $state(false);
</script>

<h2 class="page-title text-xl">Collapsible</h2>
<div class="box gap-lg">
	{#if hasDemo('collapsible', 'usage')}
		<Collapsible bind:open label={open ? 'Hide details' : 'Show details'}>
			<p>Hidden details appear here.</p>
		</Collapsible>
	{/if}

	{#if hasDemo('collapsible', 'variant')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">variants</span>
			<div class="box gap-sm">
				{#each demoValues('collapsible', 'variant') as variant (variant)}
					<Collapsible {...axisProp('collapsible', 'variant', variant)} label={variant}>
						<p>Content for {variant}.</p>
					</Collapsible>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('collapsible', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-sm">
				{#each demoValues('collapsible', 'size') as size (size)}
					<Collapsible {...axisProp('collapsible', 'size', size)} label={size}>
						<p>Size {size}.</p>
					</Collapsible>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('collapsible', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('collapsible', 'shape') as shape (shape)}
					<Collapsible {...axisProp('collapsible', 'shape', shape)} label={shape}>
						<p>Shape {shape}.</p>
					</Collapsible>
				{/each}
			</div>
		</div>
	{/if}
</div>
