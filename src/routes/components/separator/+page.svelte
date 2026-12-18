<script lang="ts">
	import { axisProp, demoValues, hasDemo, Separator } from '#lib';
</script>

<h2 class="page-title text-xl">Separator</h2>
{#if hasDemo('separator', 'orientation')}
	<div class="box gap-md">
		{#each demoValues('separator', 'orientation') as orientation (orientation)}
			{#if orientation === 'horizontal'}
				<div class="box gap-sm">
					<p class="text-sm">Above</p>
					<Separator {...axisProp('separator', 'orientation', 'horizontal')} />
					<p class="text-sm">Below</p>
				</div>
			{:else}
				<div class="row gap-sm ycenter h-bs">
					<span class="text-sm">Left</span>
					<Separator {...axisProp('separator', 'orientation', 'vertical')} />
					<span class="text-sm">Right</span>
				</div>
			{/if}
		{/each}
	</div>
{/if}
