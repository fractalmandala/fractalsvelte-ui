<script lang="ts">
	import { TimeRangeField } from '@fractaldesign/fractalsvelte-ui/time-range-field';
	import { Time } from '@internationalized/date';
	import type { TimeRange } from '@fractaldesign/fractalsvelte-ui';
	import Readout from '../../../workbench/Readout.svelte';
	import Segments from '../../../workbench/Segments.svelte';

	const format = (range: TimeRange) =>
		range.start ? range.start.toString() + ' → ' + (range.end?.toString() ?? '…') : 'none';

	let basic = $state<TimeRange>({ start: new Time(9, 0), end: new Time(17, 30) });
	let military = $state<TimeRange>({ start: new Time(13, 0), end: new Time(18, 45) });
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/time-range-field/api.md?raw';
	import comments from '../../../lib/components/time-range-field/comments.md?raw';
	import demos from '../../../lib/components/time-range-field/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Time Range Field</h1>
	<p class="page-desc text-secondary">Paired start and end time segment inputs.</p>
</header>

<article class="page-content">
	<PreviewStage demo="basic-range" demos={demos} title="Basic Range" description="Edit the start and end times independently." align="top">
		<div class="box gap-md">
			<TimeRangeField.Root bind:value={basic}>
				<TimeRangeField.Label>Working hours</TimeRangeField.Label>
				<div class="row wrap ycenter gap-sm">
					<TimeRangeField.Input type="start">
						{#snippet children({ segments })}
					<Segments ns={TimeRangeField} {segments} />
				{/snippet}
					</TimeRangeField.Input>
					<span class="text-muted">–</span>
					<TimeRangeField.Input type="end">
						{#snippet children({ segments })}
					<Segments ns={TimeRangeField} {segments} />
				{/snippet}
					</TimeRangeField.Input>
				</div>
			</TimeRangeField.Root>
			<Readout label="Range:" value={format(basic)} />
		</div>
	</PreviewStage>

	<PreviewStage demo="hour-cycle-24" demos={demos} title="Hour Cycle 24" description="A 24 hour clock range." align="top">
		<div class="box gap-md">
			<TimeRangeField.Root bind:value={military} hourCycle={24}>
				<TimeRangeField.Label>Shift</TimeRangeField.Label>
				<div class="row wrap ycenter gap-sm">
					<TimeRangeField.Input type="start">
						{#snippet children({ segments })}
					<Segments ns={TimeRangeField} {segments} />
				{/snippet}
					</TimeRangeField.Input>
					<span class="text-muted">–</span>
					<TimeRangeField.Input type="end">
						{#snippet children({ segments })}
					<Segments ns={TimeRangeField} {segments} />
				{/snippet}
					</TimeRangeField.Input>
				</div>
			</TimeRangeField.Root>
			<Readout label="Range:" value={format(military)} />
		</div>
	</PreviewStage>

	<PreviewStage demo="disabled-and-readonly" demos={demos} title="Disabled And Readonly" description="Disabled and readonly time ranges." align="top">
		<div class="box gap-md">
			<TimeRangeField.Root value={{ start: new Time(9, 0), end: new Time(17, 30) }} disabled>
				<div class="row wrap ycenter gap-sm">
					<TimeRangeField.Input type="start">
						{#snippet children({ segments })}
					<Segments ns={TimeRangeField} {segments} />
				{/snippet}
					</TimeRangeField.Input>
					<span class="text-muted">–</span>
					<TimeRangeField.Input type="end">
						{#snippet children({ segments })}
					<Segments ns={TimeRangeField} {segments} />
				{/snippet}
					</TimeRangeField.Input>
				</div>
			</TimeRangeField.Root>
			<TimeRangeField.Root value={{ start: new Time(9, 0), end: new Time(17, 30) }} readonly>
				<div class="row wrap ycenter gap-sm">
					<TimeRangeField.Input type="start">
						{#snippet children({ segments })}
					<Segments ns={TimeRangeField} {segments} />
				{/snippet}
					</TimeRangeField.Input>
					<span class="text-muted">–</span>
					<TimeRangeField.Input type="end">
						{#snippet children({ segments })}
					<Segments ns={TimeRangeField} {segments} />
				{/snippet}
					</TimeRangeField.Input>
				</div>
			</TimeRangeField.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
