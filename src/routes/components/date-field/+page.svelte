<script lang="ts">
	import { axisProp, DateField, demoValues, hasDemo } from '#lib';
	import { CalendarDate, type DateValue } from '@internationalized/date';

	let date = $state<DateValue | undefined>(new CalendarDate(2026, 12, 6));
</script>

<h2 class="page-title text-xl">DateField</h2>
<div class="box gap-lg">
	{#if hasDemo('date-field', 'usage')}
		<div class="box gap-xs">
			<DateField bind:value={date} label="Start date" />
			<p class="text-muted text-sm">Value: {date ? date.toString() : 'none'}</p>
		</div>
	{/if}

	{#if hasDemo('date-field', 'size')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">sizes</span>
			<div class="row wrap gap-md ycenter">
				{#each demoValues('date-field', 'size') as size (size)}
					<DateField {...axisProp('date-field', 'size', size)} label={size} value={new CalendarDate(2026, 12, 6)} />
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('date-field', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md ycenter">
				{#each demoValues('date-field', 'shape') as shape (shape)}
					<DateField {...axisProp('date-field', 'shape', shape)} label={shape} value={new CalendarDate(2026, 12, 6)} />
				{/each}
			</div>
		</div>
	{/if}
</div>
