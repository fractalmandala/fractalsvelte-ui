<script lang="ts">
	import { axisProp, Badge, demoValues, hasDemo } from '#lib';

</script>

<h2 class="page-title text-xl">Badge</h2>
<div class="box gap-md">
	{#if hasDemo('badge', 'variant')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">variants</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('badge', 'variant') as variant (variant)}
					<Badge {...axisProp('badge', 'variant', variant)}>{variant}</Badge>
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('badge', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('badge', 'size') as size (size)}
					<Badge {...axisProp('badge', 'variant', 'primary')} {...axisProp('badge', 'size', size)}>
						{size}
					</Badge>
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('badge', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-sm ycenter">
				{#each demoValues('badge', 'shape') as shape (shape)}
					<Badge
						{...axisProp('badge', 'variant', 'outline')}
						{...axisProp('badge', 'size', 'h-md')}
						{...axisProp('badge', 'shape', shape)}
					>
						{shape}
					</Badge>
				{/each}
			</div>
		</div>
	{/if}
</div>
