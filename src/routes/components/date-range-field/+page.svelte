<script lang="ts">
	import { axisProp, DateRangeField, demoValues, hasDemo } from '#lib';
	import { CalendarDate } from '@internationalized/date';
	import type { DateRange } from 'bits-ui';

	let range = $state<DateRange | undefined>({
		start: new CalendarDate(2026, 12, 8),
		end: new CalendarDate(2026, 12, 12)
	});
</script>

<h2 class="page-title text-xl">DateRangeField</h2>
<div class="box gap-lg">
	{#if hasDemo('date-range-field', 'usage')}
		<div class="box gap-xs">
			<DateRangeField bind:value={range} label="Trip dates" />
			<p class="text-muted text-sm">Range: {range?.start?.toString() ?? '—'} → {range?.end?.toString() ?? '—'}</p>
		</div>
	{/if}

	{#if hasDemo('date-range-field', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-sm">
				{#each demoValues('date-range-field', 'size') as size (size)}
					<DateRangeField {...axisProp('date-range-field', 'size', size)} label={size} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('date-range-field', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('date-range-field', 'shape') as shape (shape)}
					<DateRangeField {...axisProp('date-range-field', 'shape', shape)} label={shape} />
				{/each}
			</div>
		</div>
	{/if}
</div>
