<script lang="ts">
	import { RangeCalendar } from '@fractaldesign/fractalsvelte-ui/range-calendar';
	import { CalendarDate, isWeekend, type DateValue } from '@internationalized/date';
	import CalendarView from '../../../workbench/CalendarView.svelte';
	import Readout from '../../../workbench/Readout.svelte';

	import type { DateRange } from '@fractaldesign/fractalsvelte-ui';

	const format = (range: DateRange) => (range.start ? range.start.toString() + ' → ' + (range.end?.toString() ?? '…') : 'none');
	const INLINE = ['elevated', 'outlined', 'paneled'] as const;

	let basic = $state<DateRange>({ start: undefined, end: undefined });
	let twoMonth = $state<DateRange>({ start: undefined, end: undefined });
	let limited = $state<DateRange>({ start: undefined, end: undefined });
	let surfaceValue = $state<DateRange>({ start: undefined, end: undefined });
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/range-calendar/api.md?raw';
	import comments from '../../../lib/components/range-calendar/comments.md?raw';
	import demos from '../../../lib/components/range-calendar/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Range Calendar</h1>
	<p class="page-desc text-secondary">Date grid for picking a start and end date with length limits.</p>
</header>

<article class="page-content">
	<PreviewStage demo="basic-range" demos={demos} title="Basic Range" description="Click a start date then an end date." align="top">
		<div class="box gap-md xcenter">
			<RangeCalendar.Root bind:value={basic} placeholder={new CalendarDate(2026, 11, 1)} weekdayFormat="short" calendarLabel="Trip dates">
				{#snippet children({ months, weekdays })}
					<CalendarView ns={RangeCalendar} {months} {weekdays} />
				{/snippet}
			</RangeCalendar.Root>
			<Readout label="Range:" value={format(basic)} />
		</div>
	</PreviewStage>

	<PreviewStage demo="two-month-range" demos={demos} title="Two Month Range" description="Paged months let a range cross a month boundary." align="top">
		<div class="box gap-md xcenter">
			<RangeCalendar.Root bind:value={twoMonth} placeholder={new CalendarDate(2026, 11, 1)} numberOfMonths={2} pagedNavigation calendarLabel="Stay dates">
				{#snippet children({ months, weekdays })}
					<CalendarView ns={RangeCalendar} {months} {weekdays} />
				{/snippet}
			</RangeCalendar.Root>
			<Readout label="Range:" value={format(twoMonth)} />
		</div>
	</PreviewStage>

	<PreviewStage demo="min-max-days" demos={demos} title="Min And Max Days" description="Ranges must span between two and five days." align="top">
		<div class="box gap-md xcenter">
			<RangeCalendar.Root bind:value={limited} placeholder={new CalendarDate(2026, 11, 1)} minDays={2} maxDays={5} calendarLabel="Short stay">
				{#snippet children({ months, weekdays })}
					<CalendarView ns={RangeCalendar} {months} {weekdays} />
				{/snippet}
			</RangeCalendar.Root>
			<Readout label="Range:" value={format(limited)} />
		</div>
	</PreviewStage>

	<PreviewStage demo="surfaces" demos={demos} title="Surfaces" description="Elevated, outlined and paneled calendar surfaces." align="top">
		<div class="row wrap gap-lg xcenter">
			{#each INLINE as surface (surface)}
				<RangeCalendar.Root bind:value={surfaceValue} placeholder={new CalendarDate(2026, 11, 1)} {surface} calendarLabel={surface}>
					{#snippet children({ months, weekdays })}
					<CalendarView ns={RangeCalendar} {months} {weekdays} />
				{/snippet}
				</RangeCalendar.Root>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
