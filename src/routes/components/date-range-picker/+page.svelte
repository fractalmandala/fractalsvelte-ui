<script lang="ts">
	import { DateRangePicker } from '@fractaldesign/fractalsvelte-ui/date-range-picker';
	import { CalendarDate } from '@internationalized/date';
	import type { DateRange } from '@fractaldesign/fractalsvelte-ui';
	import CalendarView from '../../../workbench/CalendarView.svelte';
	import Readout from '../../../workbench/Readout.svelte';
	import Segments from '../../../workbench/Segments.svelte';

	const format = (range: DateRange) => (range.start ? range.start.toString() + ' → ' + (range.end?.toString() ?? '…') : 'none');
	const SURFACES = ['elevated', 'paneled', 'glass'] as const;

	let basic = $state<DateRange>({ start: undefined, end: undefined });
	let booking = $state<DateRange>({ start: undefined, end: undefined });
	let surfaced = $state<DateRange>({ start: undefined, end: undefined });
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/date-range-picker/api.md?raw';
	import comments from '../../../lib/components/date-range-picker/comments.md?raw';
	import demos from '../../../lib/components/date-range-picker/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Date Range Picker</h1>
	<p class="page-desc text-secondary">Paired segment inputs with a popover range calendar.</p>
</header>

<article class="page-content">
	<PreviewStage demo="basic-range" demos={demos} title="Basic Range" description="Open the calendar and pick a start then end date." align="top">
		<div class="box gap-md">
			<DateRangePicker.Root bind:value={basic} placeholder={new CalendarDate(2026, 11, 1)} >
				<DateRangePicker.Label>Trip</DateRangePicker.Label>
				<div class="row wrap ycenter gap-sm">
					<DateRangePicker.Input type="start">
						{#snippet children({ segments })}
							<Segments ns={DateRangePicker} {segments} />
						{/snippet}
					</DateRangePicker.Input>
					<span class="text-muted">–</span>
					<DateRangePicker.Input type="end">
						{#snippet children({ segments })}
							<Segments ns={DateRangePicker} {segments} />
						{/snippet}
					</DateRangePicker.Input>
					<DateRangePicker.Trigger />
				</div>
				<DateRangePicker.Portal>
					<DateRangePicker.Content >
						<DateRangePicker.Calendar>
							{#snippet children({ months, weekdays })}
								<CalendarView ns={DateRangePicker} {months} {weekdays} />
							{/snippet}
						</DateRangePicker.Calendar>
					</DateRangePicker.Content>
				</DateRangePicker.Portal>
			</DateRangePicker.Root>
			<Readout label="Range:" value={format(basic)} />
		</div>
	</PreviewStage>

	<PreviewStage demo="two-month-booking" demos={demos} title="Two Month Booking" description="Two paged months with earlier dates disabled." align="top">
		<div class="box gap-md">
			<DateRangePicker.Root bind:value={booking} placeholder={new CalendarDate(2026, 11, 1)} numberOfMonths={2} pagedNavigation minValue={new CalendarDate(2026, 11, 5)}>
				<DateRangePicker.Label>Booking</DateRangePicker.Label>
				<div class="row wrap ycenter gap-sm">
					<DateRangePicker.Input type="start">
						{#snippet children({ segments })}
							<Segments ns={DateRangePicker} {segments} />
						{/snippet}
					</DateRangePicker.Input>
					<span class="text-muted">–</span>
					<DateRangePicker.Input type="end">
						{#snippet children({ segments })}
							<Segments ns={DateRangePicker} {segments} />
						{/snippet}
					</DateRangePicker.Input>
					<DateRangePicker.Trigger />
				</div>
				<DateRangePicker.Portal>
					<DateRangePicker.Content >
						<DateRangePicker.Calendar>
							{#snippet children({ months, weekdays })}
								<CalendarView ns={DateRangePicker} {months} {weekdays} />
							{/snippet}
						</DateRangePicker.Calendar>
					</DateRangePicker.Content>
				</DateRangePicker.Portal>
			</DateRangePicker.Root>
			<Readout label="Range:" value={format(booking)} />
		</div>
	</PreviewStage>

	<PreviewStage demo="surfaces" demos={demos} title="Surfaces" description="Elevated, paneled and glass popover surfaces." align="top">
		<div class="row wrap gap-lg">
			{#each SURFACES as surface (surface)}
				<DateRangePicker.Root bind:value={surfaced} placeholder={new CalendarDate(2026, 11, 1)} >
				<DateRangePicker.Label>{surface}</DateRangePicker.Label>
				<div class="row wrap ycenter gap-sm">
					<DateRangePicker.Input type="start">
						{#snippet children({ segments })}
							<Segments ns={DateRangePicker} {segments} />
						{/snippet}
					</DateRangePicker.Input>
					<span class="text-muted">–</span>
					<DateRangePicker.Input type="end">
						{#snippet children({ segments })}
							<Segments ns={DateRangePicker} {segments} />
						{/snippet}
					</DateRangePicker.Input>
					<DateRangePicker.Trigger />
				</div>
				<DateRangePicker.Portal>
					<DateRangePicker.Content surface={surface}>
						<DateRangePicker.Calendar>
							{#snippet children({ months, weekdays })}
								<CalendarView ns={DateRangePicker} {months} {weekdays} />
							{/snippet}
						</DateRangePicker.Calendar>
					</DateRangePicker.Content>
				</DateRangePicker.Portal>
			</DateRangePicker.Root>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
