<script lang="ts">
	import { axisProp, demoValues, hasDemo, Spinner } from '#lib';

</script>

<h2 class="page-title text-xl">Spinner</h2>
{#if hasDemo('spinner', 'size')}
	<div class="box gap-xs">
		<span class="text-muted text-xs">sizes</span>
		<div class="row wrap gap-md ycenter">
			{#each demoValues('spinner', 'size') as size (size)}
				<div class="row ycenter gap-xs">
					<Spinner {...axisProp('spinner', 'size', size)} />
					<span class="text-muted text-xs">{size}</span>
				</div>
			{/each}
		</div>
	</div>
{/if}
