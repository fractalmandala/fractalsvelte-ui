<script lang="ts">
	import { XYPad, type XYPadValue } from '@fractaldesign/fractalsvelte-ui/xypad';
	import { TONES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/xypad/api.md?raw';
	import comments from '../../../lib/components/xypad/comments.md?raw';
	import demos from '../../../lib/components/xypad/demos.md?raw';

	let free = $state<XYPadValue>({ x: 0.35, y: 0.6 });
	let snapped = $state<XYPadValue>({ x: 0.5, y: 0.5 });
	let bottomOrigin = $state<XYPadValue>({ x: 0.7, y: 0.25 });
	let topOrigin = $state<XYPadValue>({ x: 0.7, y: 0.25 });
	let tonePoint = $state<XYPadValue>({ x: 0.4, y: 0.7 });
	let composed = $state<XYPadValue>({ x: 0.62, y: 0.38 });
	let locked = $state<XYPadValue>({ x: 0.5, y: 0.5 });
	let commits = $state(0);

	const edgeSizes = [
		{ size: 'xs', label: 'xs' },
		{ size: 'sm', label: 'sm' },
		{ size: 'md', label: 'md' },
		{ size: 'bs', label: 'bs' },
		{ size: 'lg', label: 'lg' },
		{ size: 'xl', label: 'xl' }
	] as const;

	function asText(next: XYPadValue): string {
		return `x ${next.x.toFixed(2)} · y ${next.y.toFixed(2)}`;
	}
</script>

{#snippet composedSurface()}
	<XYPad.Grid divisions={6} />
	<XYPad.Crosshair />
	<XYPad.Thumb diameter={28} tone="warning">
		{#snippet children({ dragging })}
			<span class="cover box xcenter ycenter">
				<span class="text-xs weight-600 text-inverse">{dragging ? '•' : '○'}</span>
			</span>
		{/snippet}
	</XYPad.Thumb>
{/snippet}

<header class="page-header">
	<h1 class="page-title">XY Pad</h1>
	<p class="page-desc text-secondary">
		Two-axis pointer surface for filter, pan and morph positions, with a hairline crosshair, grid
		snapping and full keyboard control of both axes.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic Pad"
		description="Click or drag anywhere to place the point; arrow keys step one axis at a time."
	>
		<div class="row wrap xcenter gap-xl wfull">
			<XYPad.Root
				bind:value={free}
				label="Pan / tilt"
				divisions={0}
				size="md"
				formatValue={asText}
				onValueCommit={() => (commits += 1)}
			/>
			<div class="box gap-xs">
				<span class="text-xs text-muted">Commits</span>
				<span class="text-md tabular-nums text-primary weight-500">{commits}</span>
				<span class="text-xs text-secondary">Arrow keys move one axis, Page keys move ten steps.</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="grid-snapping"
		demos={demos}
		title="Grid & Snapping"
		description="Divisions draw a hairline grid and snap the point to its intersections."
	>
		<div class="row wrap xcenter gap-xl wfull">
			<XYPad.Root bind:value={snapped} divisions={4} size="bs" label="4 × 4" />
			<div class="box gap-xs">
				<span class="text-xs text-muted">Snapped to</span>
				<span class="text-md tabular-nums text-primary weight-500">
					{snapped.x.toFixed(2)}, {snapped.y.toFixed(2)}
				</span>
				<span class="text-xs text-secondary">Set `divisions={0}` for free placement.</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="origins"
		demos={demos}
		title="Y Origins"
		description="Identical values drawn from a bottom-left origin and a top-left origin."
	>
		<div class="row wrap xcenter gap-xl wfull">
			<XYPad.Root bind:value={bottomOrigin} yOrigin="bottom" label="Bottom origin" size="sm" />
			<XYPad.Root bind:value={topOrigin} yOrigin="top" label="Top origin" size="sm" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="Six edge-length presets and one explicit pixel length."
	>
		<div class="row wrap xcenter gap-lg wfull">
			{#each edgeSizes as edge (edge.size)}
				<XYPad.Root value={{ x: 0.45, y: 0.55 }} size={edge.size} label={edge.label} showValue={false} />
			{/each}
			<XYPad.Root value={{ x: 0.45, y: 0.55 }} size={140} label="140 px" showValue={false} />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones"
		description="The point fill follows the same tone tokens as the rest of the library."
	>
		<div class="row wrap xcenter gap-lg wfull">
			{#each TONES as tone (tone)}
				<div class="box gap-xs xcenter">
					<XYPad.Root value={tonePoint} {tone} size="sm" showValue={false} />
					<span class="text-xs font-mono text-secondary">{tone}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="composed-parts"
		demos={demos}
		title="Composed Parts"
		description="Grid, crosshair and thumb are separate parts, so the surface can be rebuilt."
	>
		<div class="row wrap xcenter gap-xl wfull">
			<XYPad.Root bind:value={composed} size="bs">
				{@render composedSurface()}
			</XYPad.Root>
			<div class="box gap-xs">
				<span class="text-xs text-muted">Custom surface</span>
				<span class="text-md tabular-nums text-primary weight-500">
					{composed.x.toFixed(2)}, {composed.y.toFixed(2)}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="A locked pad keeps its position but drops out of the tab order."
	>
		<div class="row wrap xcenter gap-xl wfull">
			<XYPad.Root value={{ x: 0.5, y: 0.5 }} label="Enabled" size="sm" />
			<XYPad.Root bind:value={locked} label="Disabled" size="sm" disabled />
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
