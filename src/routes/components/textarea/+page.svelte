<script lang="ts">
	import { axisProp, demoValues, hasDemo, Textarea } from '#lib';

	let notes = $state('');
</script>

<h2 class="page-title text-xl">Textarea</h2>
<div class="box gap-md">
	{#if hasDemo('textarea', 'states')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">states</span>
			<div class="box gap-sm">
				<Textarea bind:value={notes} placeholder="Type notes" aria-label="Bound" />
				<Textarea placeholder="Disabled" disabled aria-label="Disabled" />
				<Textarea value="Invalid content" invalid aria-label="Invalid" />
				<p class="text-muted text-sm">Characters: {notes.length}</p>
			</div>
		</div>
	{/if}
	{#if hasDemo('textarea', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('textarea', 'shape') as shape (shape)}
					<Textarea {...axisProp('textarea', 'shape', shape)} placeholder={shape} aria-label={shape} />
				{/each}
			</div>
		</div>
	{/if}
</div>
