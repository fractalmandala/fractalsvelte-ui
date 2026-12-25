<script lang="ts">
	import { TimeField } from '@fractaldesign/fractalsvelte-ui/time-field';
	import { Time } from '@internationalized/date';
	import Readout from '../../../workbench/Readout.svelte';
	import Segments from '../../../workbench/Segments.svelte';

	let basic = $state<Time | undefined>(new Time(9, 30));
	let seconds = $state<Time | undefined>(new Time(14, 5, 30));
	let bounded = $state<Time | undefined>(new Time(20, 0));
	let sized = $state<Time | undefined>(new Time(9, 30));
	const SIZES = ['h-md', 'h-lg', 'h-xl'] as const;
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/time-field/api.md?raw';
	import comments from '../../../lib/components/time-field/comments.md?raw';
	import demos from '../../../lib/components/time-field/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Time Field</h1>
	<p class="page-desc text-secondary">Keyboard-editable time segments with validation and form support.</p>
</header>

<article class="page-content">
	<PreviewStage demo="basic" demos={demos} title="Basic" description="Hour, minute and day period segments." align="top">
		<div class="box gap-md">
			<TimeField.Root bind:value={basic}>
				<div class="box gap-sm">
					<TimeField.Label>Start time</TimeField.Label>
					<TimeField.Input>
						{#snippet children({ segments })}
					<Segments ns={TimeField} {segments} />
				{/snippet}
					</TimeField.Input>
				</div>
			</TimeField.Root>
			<Readout label="Value:" value={basic?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="hour-cycle-and-seconds" demos={demos} title="Hour Cycle And Seconds" description="A 24 hour clock with second granularity." align="top">
		<div class="box gap-md">
			<TimeField.Root bind:value={seconds} hourCycle={24} granularity="second">
				<div class="box gap-sm">
					<TimeField.Label>Precise time</TimeField.Label>
					<TimeField.Input>
						{#snippet children({ segments })}
					<Segments ns={TimeField} {segments} />
				{/snippet}
					</TimeField.Input>
				</div>
			</TimeField.Root>
			<Readout label="Value:" value={seconds?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="validation-bounds" demos={demos} title="Validation Bounds" description="A time after the maximum marks the field invalid." align="top">
		<div class="box gap-md">
			<TimeField.Root bind:value={bounded} minValue={new Time(9)} maxValue={new Time(17)} hourCycle={24}>
				<div class="box gap-sm">
					<TimeField.Label>Office hours</TimeField.Label>
					<TimeField.Input>
						{#snippet children({ segments })}
					<Segments ns={TimeField} {segments} />
				{/snippet}
					</TimeField.Input>
				</div>
			</TimeField.Root>
			<Readout label="Value:" value={bounded?.toString() ?? 'none'} />
		</div>
	</PreviewStage>

	<PreviewStage demo="sizes-and-states" demos={demos} title="Sizes And States" description="Height steps plus disabled and readonly states." align="top">
		<div class="box gap-md">
			{#each SIZES as size (size)}
				<TimeField.Root bind:value={sized}>
					<TimeField.Input {size}>
						{#snippet children({ segments })}
					<Segments ns={TimeField} {segments} />
				{/snippet}
					</TimeField.Input>
				</TimeField.Root>
			{/each}
			<TimeField.Root value={new Time(9, 30)} disabled>
				<TimeField.Input>
						{#snippet children({ segments })}
					<Segments ns={TimeField} {segments} />
				{/snippet}
					</TimeField.Input>
			</TimeField.Root>
			<TimeField.Root value={new Time(9, 30)} readonly>
				<TimeField.Input>
						{#snippet children({ segments })}
					<Segments ns={TimeField} {segments} />
				{/snippet}
					</TimeField.Input>
			</TimeField.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
