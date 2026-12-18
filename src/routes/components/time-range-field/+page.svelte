<script lang="ts">
	import { axisProp, demoValues, hasDemo, TimeRangeField } from '#lib';
	import { Time } from '@internationalized/date';
	import type { TimeRange } from 'bits-ui';

	let range = $state<TimeRange<Time> | undefined>({ start: new Time(9, 0), end: new Time(17, 0) });
</script>

<h2 class="page-title text-xl">TimeRangeField</h2>
<div class="box gap-lg">
	{#if hasDemo('time-range-field', 'usage')}
		<div class="box gap-xs">
			<TimeRangeField bind:value={range} label="Working hours" />
			<p class="text-muted text-sm">Range: {range?.start?.toString() ?? '—'} → {range?.end?.toString() ?? '—'}</p>
		</div>
	{/if}

	{#if hasDemo('time-range-field', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-sm">
				{#each demoValues('time-range-field', 'size') as size (size)}
					<TimeRangeField {...axisProp('time-range-field', 'size', size)} label={size} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('time-range-field', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('time-range-field', 'shape') as shape (shape)}
					<TimeRangeField {...axisProp('time-range-field', 'shape', shape)} label={shape} />
				{/each}
			</div>
		</div>
	{/if}
</div>
