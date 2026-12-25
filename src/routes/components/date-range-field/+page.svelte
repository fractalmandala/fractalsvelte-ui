<script lang="ts">
	import { DateRangeField } from '@fractaldesign/fractalsvelte-ui/date-range-field';
	import { CalendarDate } from '@internationalized/date';
	import type { DateRange } from '@fractaldesign/fractalsvelte-ui';
	import Readout from '../../../workbench/Readout.svelte';
	import Segments from '../../../workbench/Segments.svelte';

	const format = (range: DateRange) => (range.start ? range.start.toString() + ' → ' + (range.end?.toString() ?? '…') : 'none');

	let basic = $state<DateRange>({ start: new CalendarDate(2026, 11, 10), end: new CalendarDate(2026, 11, 15) });
	let bounded = $state<DateRange>({ start: new CalendarDate(2025, 1, 1), end: new CalendarDate(2025, 1, 5) });
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/date-range-field/api.md?raw';
	import comments from '../../../lib/components/date-range-field/comments.md?raw';
	import demos from '../../../lib/components/date-range-field/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Date Range Field</h1>
	<p class="page-desc text-secondary">Paired start and end date segment inputs.</p>
</header>

<article class="page-content">
	<PreviewStage demo="basic-range" demos={demos} title="Basic Range" description="Edit the start and end dates independently." align="top">
		<div class="box gap-md">
			<DateRangeField.Root bind:value={basic}>
				<DateRangeField.Label>Stay</DateRangeField.Label>
				<div class="row wrap ycenter gap-sm">
					<DateRangeField.Input type="start">
						{#snippet children({ segments })}
					<Segments ns={DateRangeField} {segments} />
				{/snippet}
					</DateRangeField.Input>
					<span class="text-muted">–</span>
					<DateRangeField.Input type="end">
						{#snippet children({ segments })}
					<Segments ns={DateRangeField} {segments} />
				{/snippet}
					</DateRangeField.Input>
				</div>
			</DateRangeField.Root>
			<Readout label="Range:" value={format(basic)} />
		</div>
	</PreviewStage>

	<PreviewStage demo="validation-bounds" demos={demos} title="Validation Bounds" description="Dates outside 2026 mark the field invalid." align="top">
		<div class="box gap-md">
			<DateRangeField.Root bind:value={bounded} minValue={new CalendarDate(2026, 1, 1)} maxValue={new CalendarDate(2026, 12, 31)}>
				<DateRangeField.Label>2026 only</DateRangeField.Label>
				<div class="row wrap ycenter gap-sm">
					<DateRangeField.Input type="start">
						{#snippet children({ segments })}
					<Segments ns={DateRangeField} {segments} />
				{/snippet}
					</DateRangeField.Input>
					<span class="text-muted">–</span>
					<DateRangeField.Input type="end">
						{#snippet children({ segments })}
					<Segments ns={DateRangeField} {segments} />
				{/snippet}
					</DateRangeField.Input>
				</div>
			</DateRangeField.Root>
			<Readout label="Range:" value={format(bounded)} />
		</div>
	</PreviewStage>

	<PreviewStage demo="disabled-and-readonly" demos={demos} title="Disabled And Readonly" description="Disabled and readonly range fields." align="top">
		<div class="box gap-md">
			<DateRangeField.Root value={{ start: new CalendarDate(2026, 11, 10), end: new CalendarDate(2026, 11, 15) }} disabled>
				<div class="row wrap ycenter gap-sm">
					<DateRangeField.Input type="start">
						{#snippet children({ segments })}
					<Segments ns={DateRangeField} {segments} />
				{/snippet}
					</DateRangeField.Input>
					<span class="text-muted">–</span>
					<DateRangeField.Input type="end">
						{#snippet children({ segments })}
					<Segments ns={DateRangeField} {segments} />
				{/snippet}
					</DateRangeField.Input>
				</div>
			</DateRangeField.Root>
			<DateRangeField.Root value={{ start: new CalendarDate(2026, 11, 10), end: new CalendarDate(2026, 11, 15) }} readonly>
				<div class="row wrap ycenter gap-sm">
					<DateRangeField.Input type="start">
						{#snippet children({ segments })}
					<Segments ns={DateRangeField} {segments} />
				{/snippet}
					</DateRangeField.Input>
					<span class="text-muted">–</span>
					<DateRangeField.Input type="end">
						{#snippet children({ segments })}
					<Segments ns={DateRangeField} {segments} />
				{/snippet}
					</DateRangeField.Input>
				</div>
			</DateRangeField.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
