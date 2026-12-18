<script lang="ts">
	import { axisProp, Calendar, demoValues, hasDemo } from '#lib';
	import { CalendarDate, type DateValue } from '@internationalized/date';

	let date = $state<DateValue | undefined>(new CalendarDate(2026, 12, 6));
	const placeholder = new CalendarDate(2026, 12, 6);
	const minValue = new CalendarDate(2026, 12, 1);
</script>

<h2 class="page-title text-xl">Calendar</h2>
<div class="box gap-lg">
	{#if hasDemo('calendar', 'usage')}
		<div class="box gap-xs">
			<Calendar bind:value={date} {placeholder} {minValue} />
			<p class="text-muted text-sm">Selected: {date ? date.toString() : 'none'}</p>
		</div>
	{/if}

	{#if hasDemo('calendar', 'surface')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">surfaces</span>
			<div class="row wrap gap-md">
				{#each demoValues('calendar', 'surface') as surface (surface)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{surface}</span>
						<Calendar {...axisProp('calendar', 'surface', surface)} {placeholder} />
					</div>
				{/each}
			</div>
		</div>
	{/if}

	{#if hasDemo('calendar', 'shape')}
		<div class="box gap-xs">
			<span class="text-muted text-xs">shapes</span>
			<div class="row wrap gap-md">
				{#each demoValues('calendar', 'shape') as shape (shape)}
					<div class="box gap-xs">
						<span class="text-muted text-xs">{shape}</span>
						<Calendar {...axisProp('calendar', 'shape', shape)} {placeholder} />
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
