<script lang="ts">
	import { axisProp, demoValues, hasDemo, TimeField } from '#lib';
	import { Time } from '@internationalized/date';

	let time = $state<Time | undefined>(new Time(9, 30));
</script>

<h2 class="page-title text-xl">TimeField</h2>
<div class="box gap-lg">
	{#if hasDemo('time-field', 'usage')}
		<div class="box gap-xs">
			<TimeField bind:value={time} label="Meeting time" />
			<p class="text-muted text-sm">Value: {time ? time.toString() : 'none'}</p>
		</div>
	{/if}

	{#if hasDemo('time-field', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="row wrap gap-md ycenter">
				{#each demoValues('time-field', 'size') as size (size)}
					<TimeField {...axisProp('time-field', 'size', size)} label={size} value={new Time(9, 30)} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('time-field', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md ycenter">
				{#each demoValues('time-field', 'shape') as shape (shape)}
					<TimeField {...axisProp('time-field', 'shape', shape)} label={shape} value={new Time(9, 30)} />
				{/each}
			</div>
		</div>
	{/if}
</div>
