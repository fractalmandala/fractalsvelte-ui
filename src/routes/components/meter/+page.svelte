<script lang="ts">
	import { axisProp, demoValues, hasDemo, Meter } from '#lib';

</script>

<h2 class="page-title text-xl">Meter</h2>
<div class="box gap-md">
	{#if hasDemo('meter', 'usage')}
		<div class="box gap-sm">
			<Meter label="Storage used" value={30} low={25} high={80} optimum={20} />
			<p class="text-muted text-sm">30 of 100 GB</p>
			<Meter label="Battery" value={85} low={20} high={80} optimum={100} />
			<p class="text-muted text-sm">85%</p>
		</div>
	{/if}
	{#if hasDemo('meter', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-sm">
				{#each demoValues('meter', 'size') as size (size)}
					<Meter label={size} value={65} {...axisProp('meter', 'size', size)} />
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('meter', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('meter', 'shape') as shape (shape)}
					<Meter
						label={shape}
						value={65}
						{...axisProp('meter', 'size', 'h-sm')}
						{...axisProp('meter', 'shape', shape)}
					/>
				{/each}
			</div>
		</div>
	{/if}
</div>
