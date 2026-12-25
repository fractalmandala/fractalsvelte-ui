<script lang="ts">
	import { RotaryDial } from '@fractaldesign/fractalsvelte-ui/rotary-dial';
	import { TONES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/rotary-dial/api.md?raw';
	import comments from '../../../lib/components/rotary-dial/comments.md?raw';
	import demos from '../../../lib/components/rotary-dial/demos.md?raw';

	let volume = $state(64);
	let fineValue = $state(38);
	let fullTurn = $state(72);
	let halfTurn = $state(45);
	let narrow = $state(20);
	let toneValue = $state(58);
	let customValue = $state(41);
	let locked = $state(55);
	let lastCommit = $state('—');

	const sizeSteps = [
		{ size: 'xs', label: 'xs' },
		{ size: 'sm', label: 'sm' },
		{ size: 'md', label: 'md' },
		{ size: 'bs', label: 'bs' },
		{ size: 'lg', label: 'lg' },
		{ size: 'xl', label: 'xl' }
	] as const;

	function percent(next: number): string {
		return `${Math.round(next)}%`;
	}
</script>

{#snippet customFace()}
	<RotaryDial.Ring tone="success" />
	<RotaryDial.Pointer tone="success">
		{#snippet children({ dragging })}
			<span class="text-xs weight-600 text-primary">{dragging ? 'held' : 'idle'}</span>
			<span class="grow"></span>
		{/snippet}
	</RotaryDial.Pointer>
	<RotaryDial.Readout tone="success">
		{#snippet children({ text })}
			<span class="text-xs text-muted">level</span>
			<span class="text-primary weight-600">{text}</span>
		{/snippet}
	</RotaryDial.Readout>
{/snippet}

<header class="page-header">
	<h1 class="page-title">Rotary Dial</h1>
	<p class="page-desc text-secondary">
		Knob-style numeric input on a conic arc: bearing drag, fine vertical trim, and full slider
		keyboard semantics.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic Dial"
		description="Drag the knob or focus it and use arrow keys, Page keys, Home and End."
	>
		<div class="row wrap xcenter gap-xl wfull">
			<RotaryDial.Root
				bind:value={volume}
				label="Volume"
				min={0}
				max={100}
				size="lg"
				formatValue={percent}
				onValueCommit={(next) => (lastCommit = percent(next))}
			/>
			<div class="box gap-xs">
				<span class="text-xs text-muted">Committed</span>
				<span class="text-md tabular-nums text-primary weight-500">{lastCommit}</span>
				<span class="text-xs text-secondary">Live value: {volume}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="Six diameter presets and one explicit pixel diameter."
	>
		<div class="row wrap xcenter gap-lg wfull">
			{#each sizeSteps as step (step.size)}
				<RotaryDial.Root value={55} size={step.size} label={step.label} />
			{/each}
			<RotaryDial.Root value={55} size={110} label="110 px" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="arcs"
		demos={demos}
		title="Arc Sweeps"
		description="The ring is rotated by startAngle so any arc from a narrow gauge to a full turn works."
	>
		<div class="row wrap xcenter gap-xl wfull">
			<RotaryDial.Root bind:value={fullTurn} sweep={360} startAngle={0} label="Full turn" />
			<RotaryDial.Root bind:value={halfTurn} sweep={180} startAngle={90} label="Half turn" />
			<RotaryDial.Root bind:value={narrow} sweep={90} startAngle={135} label="Narrow" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="drag-modes"
		demos={demos}
		title="Drag Modes"
		description="Bearing drag jumps to the pointer, vertical trim moves a fixed fraction per pixel."
	>
		<div class="row wrap xcenter gap-xl wfull">
			<RotaryDial.Root bind:value={fineValue} drag="angle" label="Angle" size="md" />
			<RotaryDial.Root bind:value={fineValue} drag="vertical" label="Vertical trim" size="md" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones"
		description="Arc and pointer take the same tone token as the rest of the library."
	>
		<div class="row wrap xcenter gap-lg wfull">
			{#each TONES as tone (tone)}
				<div class="box gap-xs xcenter">
					<RotaryDial.Root value={toneValue} {tone} size="sm" showValue={false} />
					<span class="text-xs font-mono text-secondary">{tone}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="custom-parts"
		demos={demos}
		title="Composed Parts"
		description="Ring, Pointer and Readout are separate parts, so the face can be rebuilt entirely."
	>
		<div class="row wrap xcenter gap-xl wfull">
			<RotaryDial.Root bind:value={customValue} size="bs" showValue={false}>
				{@render customFace()}
			</RotaryDial.Root>
			<div class="box gap-xs">
				<span class="text-xs text-muted">Custom face</span>
				<span class="text-md tabular-nums text-primary weight-500">{customValue}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="A locked dial keeps its value but drops out of the tab order."
	>
		<div class="row wrap xcenter gap-xl wfull">
			<RotaryDial.Root value={55} label="Enabled" size="md" />
			<RotaryDial.Root bind:value={locked} label="Disabled" size="md" disabled />
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
