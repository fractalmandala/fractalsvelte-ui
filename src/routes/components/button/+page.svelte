<script lang="ts">
	import { axisProp, Button, demoValues, hasDemo } from '#lib';

</script>

<h2 class="page-title text-xl">Button</h2>
<div class="box gap-lg">
	{#if hasDemo('button', 'variant')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">variants</span>
			{#each demoValues('button', 'variant') as variant (variant)}
				<div class="row wrap gap-sm ycenter">
					<span class="text-muted text-xs">{variant}</span>
					<Button {...axisProp('button', 'variant', variant)} {...axisProp('button', 'size', 'h-bs')}>
						{variant}
					</Button>
					<Button
						{...axisProp('button', 'variant', variant)}
						{...axisProp('button', 'size', 'h-bs')}
						disabled
					>
						disabled
					</Button>
				</div>
			{/each}
		</div>
	{/if}

	{#if hasDemo('button', 'size')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">sizes</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('button', 'size') as size (size)}
					<Button {...axisProp('button', 'variant', 'primary')} {...axisProp('button', 'size', size)}>
						{size}
					</Button>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('button', 'shape')}
		<div class="box gap-sm">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('button', 'shape') as shape (shape)}
					<Button
						{...axisProp('button', 'variant', 'outline')}
						{...axisProp('button', 'size', 'h-lg')}
						{...axisProp('button', 'shape', shape)}
					>
						{shape}
					</Button>
				{/each}
			</div>
		</div>
	{/if}
</div>
