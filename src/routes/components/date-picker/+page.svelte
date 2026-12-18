<script lang="ts">
	import { axisProp, DatePicker, demoValues, hasDemo } from '#lib';
	import { CalendarDate, type DateValue } from '@internationalized/date';

	let date = $state<DateValue | undefined>(new CalendarDate(2026, 12, 6));
	const placeholder = new CalendarDate(2026, 12, 6);
</script>

<h2 class="page-title text-xl">DatePicker</h2>
<div class="box gap-lg">
	{#if hasDemo('date-picker', 'usage')}
		<div class="box gap-xs">
			<DatePicker bind:value={date} label="Due date" {placeholder} />
			<p class="text-muted text-sm">Value: {date ? date.toString() : 'none'}</p>
		</div>
	{/if}

	{#if hasDemo('date-picker', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="row wrap gap-md">
				{#each demoValues('date-picker', 'size') as size (size)}
					<DatePicker {...axisProp('date-picker', 'size', size)} label={size} {placeholder} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('date-picker', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md">
				{#each demoValues('date-picker', 'shape') as shape (shape)}
					<DatePicker {...axisProp('date-picker', 'shape', shape)} label={shape} {placeholder} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('date-picker', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces (popover)</span>
			<div class="row wrap gap-md">
				{#each demoValues('date-picker', 'surface') as surface (surface)}
					<DatePicker {...axisProp('date-picker', 'surface', surface)} label={surface} {placeholder} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('date-picker', 'variant')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">trigger variants</span>
			<div class="row wrap gap-md">
				{#each demoValues('date-picker', 'variant') as variant (variant)}
					<DatePicker {...axisProp('date-picker', 'variant', variant)} label={variant} {placeholder} />
				{/each}
			</div>
		</div>
	{/if}
</div>
