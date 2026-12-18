<script lang="ts">
	import { Accordion, axisProp, demoValues, hasDemo } from '#lib';

	let value = $state('one');
	let multiValue = $state<string[]>(['one', 'two']);
	const items = [
		{ value: 'one', title: 'What is fractalstyler?' },
		{ value: 'two', title: 'Can I change the colours?' },
		{ value: 'three', title: 'Is it accessible?' }
	];
	const short = [
		{ value: 'a', title: 'First section' },
		{ value: 'b', title: 'Second section' }
	];
</script>

<h2 class="page-title text-xl">Accordion</h2>
<div class="box gap-lg">
	{#if hasDemo('accordion', 'usage')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">single (default — opening another closes the current one)</span>
			<Accordion {items} bind:value>
				{#snippet children(item)}
					<p>Answer for <strong>{item}</strong>.</p>
				{/snippet}
			</Accordion>
			<p class="text-muted text-sm">Open: {value || 'none'}</p>
		</div>
	{/if}

	{#if hasDemo('accordion', 'multiple')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">multiple (open items stay open)</span>
			<Accordion {items} multiple bind:value={multiValue}>
				{#snippet children(item)}
					<p>Answer for <strong>{item}</strong>.</p>
				{/snippet}
			</Accordion>
			<p class="text-muted text-sm">Open: {multiValue.join(', ') || 'none'}</p>
		</div>
	{/if}

	{#if hasDemo('accordion', 'surface')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">surfaces</span>
			<div class="box gap-md">
				{#each demoValues('accordion', 'surface') as surface (surface)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{surface}</span>
						<Accordion items={short} {...axisProp('accordion', 'surface', surface)} value="a">
							{#snippet children()}
								<p>Accordion with the {surface} surface.</p>
							{/snippet}
						</Accordion>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('accordion', 'variant')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">variants</span>
			<div class="box gap-md">
				{#each demoValues('accordion', 'variant') as variant (variant)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{variant}</span>
						<Accordion items={short} {...axisProp('accordion', 'variant', variant)}>
							{#snippet children()}
								<p>Trigger variant: {variant}.</p>
							{/snippet}
						</Accordion>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('accordion', 'size')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-md">
				{#each demoValues('accordion', 'size') as size (size)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{size}</span>
						<Accordion items={short} {...axisProp('accordion', 'size', size)}>
							{#snippet children()}
								<p>Trigger size: {size}.</p>
							{/snippet}
						</Accordion>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('accordion', 'shape')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-md">
				{#each demoValues('accordion', 'shape') as shape (shape)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{shape}</span>
						<Accordion items={short} {...axisProp('accordion', 'shape', shape)}>
							{#snippet children()}
								<p>Container shape: {shape}.</p>
							{/snippet}
						</Accordion>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
