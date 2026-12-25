<script lang="ts">
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';
import {
	TextShimmer,
	TEXT_SHIMMER_LAYERS,
	TEXT_SHIMMER_TEXTS
} from '@fractaldesign/fractalsvelte-ui/text-shimmer';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/text-shimmer/api.md?raw';
	import comments from '../../../lib/components/text-shimmer/comments.md?raw';
	import demos from '../../../lib/components/text-shimmer/demos.md?raw';

	const SKELETON_WIDTHS = ['width-md', 'width-lg', 'width-sm'] as const;

	let working = $state(true);
	let messageIndex = $state(0);
	let liveLog = $state<string[]>([]);

	function nextMessage() {
		messageIndex = (messageIndex + 1) % TEXT_SHIMMER_TEXTS.length;
		const message = TEXT_SHIMMER_TEXTS[messageIndex];
		liveLog = [...liveLog.slice(-4), message];
	}
</script>

<header class="page-header">
	<h1 class="page-title">Text Shimmer</h1>
	<p class="page-desc text-secondary">
		A status line with a highlight band travelling across it, built from the live shimmer keyframe.
	</p>
</header>

<article class="page-content">
	{#snippet statusControls()}
		<div class="row wrap ycenter gap-md">
			<label class="row ycenter gap-sm text-sm text-secondary">
				<Switch.Root bind:checked={working} />
				Working
			</label>
		</div>
	{/snippet}

	<PreviewStage
		demo="status"
		demos={demos}
		title="Working"
		description="The band unmounts when active is false, so an idle label costs nothing and stops repainting."
		align="top"
		controls={statusControls}
	>
		<div class="box gap-md wfull">
			<TextShimmer.Root text="Reading the workspace" active={working} class="text-lg weight-600" />
			<TextShimmer.Root
				text="Thinking it through"
				active={working}
				bandLayer="behind"
				class="text-lg weight-600"
			/>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="layers"
		demos={demos}
		title="Band layer"
		description="above sweeps the highlight over the glyphs; behind keeps the letterforms clean and glides under them."
		align="top"
	>
		<div class="grid grid-2 gap-lg">
			{#each TEXT_SHIMMER_LAYERS as bandLayer ('layer-' + bandLayer)}
				<div class="box gap-sm wfull min0">
					<TextShimmer.Root
						text="Composing the reply"
						{bandLayer}
						class="text-xl weight-600 wfull min0"
					/>
					<span class="text-xs text-muted font-mono">bandLayer={bandLayer}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="live"
		demos={demos}
		title="Live region"
		description="role=status announces each new message; the sweep only says the wait is still happening."
		align="top"
		logs={liveLog}
	>
		<div class="box gap-md wfull measure-md">
			<TextShimmer.Root text={TEXT_SHIMMER_TEXTS[messageIndex]} live class="text-lg weight-600" />
			<div class="row wrap ycenter gap-md">
				<button
					type="button"
					class="tag row ycenter pointer focus-ring press mincurved"
					onclick={nextMessage}
				>
					Advance the job
				</button>
				<span class="text-xs text-muted font-mono">step {messageIndex + 1}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="compose"
		demos={demos}
		title="Sweep on custom content"
		description="TextShimmer.Sweep is public: wrap anything in a relative box and the band rides across it."
		align="top"
	>
		<div class="box gap-sm wfull measure-md">
			{#each SKELETON_WIDTHS as width (width)}
				<span class={['relative', 'isolate', 'block', 'wfull', 'min0']}>
					<span class={['block', 'h-xs', 'bg-panel', 'radius-sm', width]}></span>
					<TextShimmer.Sweep />
				</span>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
