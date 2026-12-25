<script lang="ts">
	import { DatePicker } from '@fractaldesign/fractalsvelte-ui/date-picker';
	import { CalendarDate, isWeekend, type DateValue } from '@internationalized/date';
	import CalendarView from '../../../workbench/CalendarView.svelte';
	import Readout from '../../../workbench/Readout.svelte';
	import Segments from '../../../workbench/Segments.svelte';

	const YEARS = [2024, 2025, 2026, 2027, 2028];
	const SURFACES = ['elevated', 'paneled', 'glass'] as const;

	let basic = $state<DateValue | undefined>(new CalendarDate(2026, 11, 19));
	let navigation = $state<DateValue | undefined>(new CalendarDate(2026, 11, 19));
	let bounded = $state<DateValue | undefined>(new CalendarDate(2026, 12, 3));
	let surfaced = $state<DateValue | undefined>(new CalendarDate(2026, 11, 19));
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/date-picker/api.md?raw';
	import comments from '../../../lib/components/date-picker/comments.md?raw';
	import demos from '../../../lib/components/date-picker/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Date Picker</h1>
	<p class="page-desc text-secondary">Segment input with a popover calendar for choosing a date.</p>
</header>

<article class="page-content">
	<PreviewStage demo="basic" demos={demos} title="Basic" description="Open the calendar from the trigger; picking a date closes it." align="top">
		<div class="box gap-md">
			<DatePicker.Root bind:value={basic} placeholder={new CalendarDate(2026, 11, 1)} >
				<div class="box gap-sm">
					<DatePicker.Label>Departure</DatePicker.Label>
					<DatePicker.Input>
						{#snippet children({ segments })}
							<Segments ns={DatePicker} {segments} />
							<DatePicker.Trigger />
						{/snippet}
					</DatePicker.Input>
				</div>
				<DatePicker.Portal>
					<DatePicker.Content >
						<DatePicker.Calendar>
							{#snippet children({ months, weekdays })}
								<CalendarView ns={DatePicker} {months} {weekdays} />
							{/snippet}
						</DatePicker.Calendar>
					</DatePicker.Content>
				</DatePicker.Portal>
			</DatePicker.Root>
			<Readout label="Value:" value={basic?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="month-year-navigation" demos={demos} title="Month And Year Navigation" description="Month and year dropdowns inside the popover calendar." align="top">
		<div class="box gap-md">
			<DatePicker.Root bind:value={navigation} placeholder={new CalendarDate(2026, 11, 1)} >
				<div class="box gap-sm">
					<DatePicker.Label>Birth date</DatePicker.Label>
					<DatePicker.Input>
						{#snippet children({ segments })}
							<Segments ns={DatePicker} {segments} />
							<DatePicker.Trigger />
						{/snippet}
					</DatePicker.Input>
				</div>
				<DatePicker.Portal>
					<DatePicker.Content >
						<DatePicker.Calendar>
							{#snippet children({ months, weekdays })}
								<CalendarView ns={DatePicker} {months} {weekdays} selects years={YEARS} />
							{/snippet}
						</DatePicker.Calendar>
					</DatePicker.Content>
				</DatePicker.Portal>
			</DatePicker.Root>
			<Readout label="Value:" value={navigation?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="constraints-and-unavailable" demos={demos} title="Constraints And Unavailable" description="Bounds, disabled weekends and an unavailable day." align="top">
		<div class="box gap-md">
			<DatePicker.Root bind:value={bounded} placeholder={new CalendarDate(2026, 11, 1)} minValue={new CalendarDate(2026, 11, 5)} maxValue={new CalendarDate(2027, 2, 20)} isDateDisabled={(date) => isWeekend(date, 'en-US')} isDateUnavailable={(date) => date.day === 13}>
				<div class="box gap-sm">
					<DatePicker.Label>Booking</DatePicker.Label>
					<DatePicker.Input>
						{#snippet children({ segments })}
							<Segments ns={DatePicker} {segments} />
							<DatePicker.Trigger />
						{/snippet}
					</DatePicker.Input>
				</div>
				<DatePicker.Portal>
					<DatePicker.Content >
						<DatePicker.Calendar>
							{#snippet children({ months, weekdays })}
								<CalendarView ns={DatePicker} {months} {weekdays} />
							{/snippet}
						</DatePicker.Calendar>
					</DatePicker.Content>
				</DatePicker.Portal>
			</DatePicker.Root>
			<Readout label="Value:" value={bounded?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="surfaces" demos={demos} title="Surfaces" description="Elevated, paneled and glass popover surfaces." align="top">
		<div class="row wrap gap-lg">
			{#each SURFACES as surface (surface)}
				<DatePicker.Root bind:value={surfaced} placeholder={new CalendarDate(2026, 11, 1)} >
				<div class="box gap-sm">
					<DatePicker.Label>{surface}</DatePicker.Label>
					<DatePicker.Input>
						{#snippet children({ segments })}
							<Segments ns={DatePicker} {segments} />
							<DatePicker.Trigger />
						{/snippet}
					</DatePicker.Input>
				</div>
				<DatePicker.Portal>
					<DatePicker.Content surface={surface}>
						<DatePicker.Calendar>
							{#snippet children({ months, weekdays })}
								<CalendarView ns={DatePicker} {months} {weekdays} />
							{/snippet}
						</DatePicker.Calendar>
					</DatePicker.Content>
				</DatePicker.Portal>
			</DatePicker.Root>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
