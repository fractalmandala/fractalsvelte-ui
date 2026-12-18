<script lang="ts">
	import { Alert, axisProp, demoValues, hasDemo } from '#lib';
</script>

<h2 class="page-title text-xl">Alert</h2>
<div class="box gap-md">
	{#if hasDemo('alert', 'tone')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">tones</span>
			<div class="box gap-sm">
				{#each demoValues('alert', 'tone') as tone (tone)}
					<Alert {...axisProp('alert', 'tone', tone)} title={tone}>This is a {tone} alert message.</Alert>
				{/each}
			</div>
		</div>
	{/if}
	{#if hasDemo('alert', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('alert', 'shape') as shape (shape)}
					<Alert {...axisProp('alert', 'tone', 'info')} {...axisProp('alert', 'shape', shape)} title={shape}>
						Alert with {shape} shape.
					</Alert>
				{/each}
			</div>
		</div>
	{/if}
</div>
