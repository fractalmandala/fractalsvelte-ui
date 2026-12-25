<script lang="ts">
	import { DateField } from '@fractaldesign/fractalsvelte-ui/date-field';
	import { CalendarDate, CalendarDateTime, type DateValue } from '@internationalized/date';
	import Readout from '../../../workbench/Readout.svelte';
	import Segments from '../../../workbench/Segments.svelte';

	let basic = $state<DateValue | undefined>(new CalendarDate(2026, 11, 19));
	let timed = $state<DateValue | undefined>(new CalendarDateTime(2026, 11, 19, 14, 30));
	let bounded = $state<DateValue | undefined>(new CalendarDate(2025, 1, 1));
	let sized = $state<DateValue | undefined>(new CalendarDate(2026, 11, 19));
	const SIZES = ['h-md', 'h-lg', 'h-xl'] as const;
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/date-field/api.md?raw';
	import comments from '../../../lib/components/date-field/comments.md?raw';
	import demos from '../../../lib/components/date-field/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Date Field</h1>
	<p class="page-desc text-secondary">Keyboard-editable date segments with validation and form support.</p>
</header>

<article class="page-content">
	<PreviewStage demo="basic" demos={demos} title="Basic" description="Month, day and year segments editable with arrow keys." align="top">
		<div class="box gap-md">
			<DateField.Root bind:value={basic}>
				<div class="box gap-sm">
					<DateField.Label>Birth date</DateField.Label>
					<DateField.Input>
						{#snippet children({ segments })}
					<Segments ns={DateField} {segments} />
				{/snippet}
					</DateField.Input>
				</div>
			</DateField.Root>
			<Readout label="Value:" value={basic?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="granularity-and-locale" demos={demos} title="Granularity And Locale" description="Minute granularity on a 24 hour clock in German." align="top">
		<div class="box gap-md">
			<DateField.Root bind:value={timed} granularity="minute" hourCycle={24} locale="de-DE">
				<div class="box gap-sm">
					<DateField.Label>Meeting time</DateField.Label>
					<DateField.Input>
						{#snippet children({ segments })}
					<Segments ns={DateField} {segments} />
				{/snippet}
					</DateField.Input>
				</div>
			</DateField.Root>
			<Readout label="Value:" value={timed?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="validation-bounds" demos={demos} title="Validation Bounds" description="A date before the minimum marks the field invalid." align="top">
		<div class="box gap-md">
			<DateField.Root bind:value={bounded} minValue={new CalendarDate(2026, 1, 1)} maxValue={new CalendarDate(2026, 12, 31)}>
				<div class="box gap-sm">
					<DateField.Label>2026 only</DateField.Label>
					<DateField.Input>
						{#snippet children({ segments })}
					<Segments ns={DateField} {segments} />
				{/snippet}
					</DateField.Input>
				</div>
			</DateField.Root>
			<Readout label="Value:" value={bounded?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="sizes-and-states" demos={demos} title="Sizes And States" description="Height steps plus disabled and readonly states." align="top">
		<div class="box gap-md">
			{#each SIZES as size (size)}
				<DateField.Root bind:value={sized}>
					<DateField.Input {size}>
						{#snippet children({ segments })}
					<Segments ns={DateField} {segments} />
				{/snippet}
					</DateField.Input>
				</DateField.Root>
			{/each}
			<DateField.Root value={new CalendarDate(2026, 11, 19)} disabled>
				<DateField.Input>
					{#snippet children({ segments })}
					<Segments ns={DateField} {segments} />
				{/snippet}
				</DateField.Input>
			</DateField.Root>
			<DateField.Root value={new CalendarDate(2026, 11, 19)} readonly>
				<DateField.Input>
					{#snippet children({ segments })}
					<Segments ns={DateField} {segments} />
				{/snippet}
				</DateField.Input>
			</DateField.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
