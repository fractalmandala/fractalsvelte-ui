<script lang="ts">
	import { axisProp, DateRangePicker, demoValues, hasDemo } from '#lib';
	import { CalendarDate } from '@internationalized/date';
	import type { DateRange } from 'bits-ui';

	let range = $state<DateRange | undefined>({
		start: new CalendarDate(2026, 12, 8),
		end: new CalendarDate(2026, 12, 12)
	});
	const placeholder = new CalendarDate(2026, 12, 8);
</script>

<h2 class="page-title text-xl">DateRangePicker</h2>
<div class="box gap-lg">
	{#if hasDemo('date-range-picker', 'usage')}
		<div class="box gap-xs">
			<DateRangePicker bind:value={range} label="Stay" {placeholder} />
			<p class="text-muted text-sm">Range: {range?.start?.toString() ?? '—'} → {range?.end?.toString() ?? '—'}</p>
		</div>
	{/if}

	{#if hasDemo('date-range-picker', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="box gap-sm">
				{#each demoValues('date-range-picker', 'size') as size (size)}
					<DateRangePicker {...axisProp('date-range-picker', 'size', size)} label={size} {placeholder} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('date-range-picker', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="box gap-sm">
				{#each demoValues('date-range-picker', 'shape') as shape (shape)}
					<DateRangePicker {...axisProp('date-range-picker', 'shape', shape)} label={shape} {placeholder} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('date-range-picker', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces (popover)</span>
			<div class="box gap-sm">
				{#each demoValues('date-range-picker', 'surface') as surface (surface)}
					<DateRangePicker {...axisProp('date-range-picker', 'surface', surface)} label={surface} {placeholder} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('date-range-picker', 'variant')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">trigger variants</span>
			<div class="row wrap gap-md">
				{#each demoValues('date-range-picker', 'variant') as variant (variant)}
					<DateRangePicker {...axisProp('date-range-picker', 'variant', variant)} label={variant} {placeholder} />
				{/each}
			</div>
		</div>
	{/if}
</div>
