<script lang="ts">
	import { Calendar } from '@fractaldesign/fractalsvelte-ui/calendar';
	import { CalendarDate, isWeekend, type DateValue } from '@internationalized/date';
	import CalendarView from '../../../workbench/CalendarView.svelte';
	import Readout from '../../../workbench/Readout.svelte';

	const YEARS = [2024, 2025, 2026, 2027, 2028];

	let single = $state<DateValue | undefined>(new CalendarDate(2026, 11, 19));
	let multiple = $state<DateValue[]>([new CalendarDate(2026, 11, 5), new CalendarDate(2026, 11, 12)]);
	let selectValue = $state<DateValue | undefined>(new CalendarDate(2026, 11, 19));
	let boundedValue = $state<DateValue | undefined>(new CalendarDate(2026, 12, 3));
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/calendar/api.md?raw';
	import comments from '../../../lib/components/calendar/comments.md?raw';
	import demos from '../../../lib/components/calendar/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Calendar</h1>
	<p class="page-desc text-secondary">Date grid with single and multiple selection, month navigation and constraints.</p>
</header>

<article class="page-content">
	<PreviewStage demo="single" demos={demos} title="Single" description="Select one date and move between months." align="top">
		<div class="box gap-md xcenter">
			<Calendar.Root type="single" bind:value={single} placeholder={new CalendarDate(2026, 11, 1)} weekdayFormat="short" calendarLabel="Appointment date">
				{#snippet children({ months, weekdays })}
					<CalendarView ns={Calendar} {months} {weekdays} />
				{/snippet}
			</Calendar.Root>
			<Readout label="Selected:" value={single?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="multiple" demos={demos} title="Multiple" description="Select several dates stored in a bound array." align="top">
		<div class="box gap-md xcenter">
			<Calendar.Root type="multiple" bind:value={multiple} placeholder={new CalendarDate(2026, 11, 1)} weekdayFormat="short" calendarLabel="Event dates">
				{#snippet children({ months, weekdays })}
					<CalendarView ns={Calendar} {months} {weekdays} />
				{/snippet}
			</Calendar.Root>
			<Readout label="Selected:" value={multiple.length ? multiple.map((date) => date.toString()).join(', ') : 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="month-year-select" demos={demos} title="Month And Year Select" description="Dropdowns in the header replace the plain heading." align="top">
		<div class="box gap-md xcenter">
			<Calendar.Root type="single" bind:value={selectValue} placeholder={new CalendarDate(2026, 11, 1)} calendarLabel="Birth date">
				{#snippet children({ months, weekdays })}
					<CalendarView ns={Calendar} {months} {weekdays} selects years={YEARS} />
				{/snippet}
			</Calendar.Root>
			<Readout label="Selected:" value={selectValue?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="multi-month-and-constraints" demos={demos} title="Multi Month And Constraints" description="Two paged months with bounds, disabled weekends and an unavailable day." align="top">
		<div class="box gap-md xcenter">
			<Calendar.Root
				type="single"
				bind:value={boundedValue}
				placeholder={new CalendarDate(2026, 12, 1)}
				numberOfMonths={2}
				pagedNavigation
				fixedWeeks
				minValue={new CalendarDate(2026, 11, 5)}
				maxValue={new CalendarDate(2027, 2, 20)}
				isDateDisabled={(date) => isWeekend(date, 'en-US')}
				isDateUnavailable={(date) => date.day === 13}
				calendarLabel="Booking date"
			>
				{#snippet children({ months, weekdays })}
					<CalendarView ns={Calendar} {months} {weekdays} />
				{/snippet}
			</Calendar.Root>
			<Readout label="Selected:" value={boundedValue?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
