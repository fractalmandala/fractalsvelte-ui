<script lang="ts">
	import { axisProp, demoValues, hasDemo, RangeCalendar } from '#lib';
	import { CalendarDate } from '@internationalized/date';
	import type { DateRange } from 'bits-ui';

	let range = $state<DateRange | undefined>({
		start: new CalendarDate(2026, 12, 8),
		end: new CalendarDate(2026, 12, 12)
	});
	const placeholder = new CalendarDate(2026, 12, 8);
	const minValue = new CalendarDate(2026, 12, 1);
</script>

<h2 class="page-title text-xl">RangeCalendar</h2>
<div class="box gap-lg">
	{#if hasDemo('range-calendar', 'usage')}
		<div class="box gap-xs">
			<RangeCalendar bind:value={range} {placeholder} {minValue} />
			<p class="text-muted text-sm">
				Range: {range?.start?.toString() ?? '—'} → {range?.end?.toString() ?? '—'}
			</p>
		</div>
	{/if}

	{#if hasDemo('range-calendar', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-md">
				{#each demoValues('range-calendar', 'surface') as surface (surface)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{surface}</span>
						<RangeCalendar {...axisProp('range-calendar', 'surface', surface)} {placeholder} />
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('range-calendar', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md">
				{#each demoValues('range-calendar', 'shape') as shape (shape)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{shape}</span>
						<RangeCalendar {...axisProp('range-calendar', 'shape', shape)} {placeholder} />
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
