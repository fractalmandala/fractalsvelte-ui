<script lang="ts">
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';
	import { BeforeAfter } from '@fractaldesign/fractalsvelte-ui/before-after';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/before-after/api.md?raw';
	import comments from '../../../lib/components/before-after/comments.md?raw';
	import demos from '../../../lib/components/before-after/demos.md?raw';
	import type { BeforeAfterFrame } from '@fractaldesign/fractalsvelte-ui/before-after';

	let controlled = $state(38);
	let locked = $state(false);

	const DEMO_FRAMES: BeforeAfterFrame[] = ['1-1', '3-4', '16-9'];
</script>

<header class="page-header">
	<h1 class="page-title">Before After</h1>
	<p class="page-desc text-secondary">
		Two panes on one surface with a draggable, keyboard-operable split.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="images"
		demos={demos}
		title="Images"
		description="Drag anywhere on the surface, click to jump, or step the handle with arrow keys."
		align="top"
	>
		<BeforeAfter.Root frame="16-9" class="wfull measure-lg">
			<BeforeAfter.After label="After">
				<img src="/avatar-demo.png" alt="" class="hfull select-none pointer-none" />
			</BeforeAfter.After>
			<BeforeAfter.Before label="Before">
				<img src="/avatar-demo.png" alt="" class="hfull select-none pointer-none" />
				<div class="cover bg-scrim pointer-none"></div>
			</BeforeAfter.Before>
			<BeforeAfter.Divider />
			<BeforeAfter.Handle />
		</BeforeAfter.Root>
	</PreviewStage>

	<PreviewStage
		demo="content"
		demos={demos}
		title="Content Panes"
		description="Styled text panes swapped at the split; content reflows inside the clipped pane."
		align="top"
	>
		<BeforeAfter.Root frame="4-3" class="wfull measure-md">
			<BeforeAfter.After class="bg-surface pad-md gap-sm">
				<span class="text-lg weight-600 text-primary">Redesigned</span>
				<span class="text-sm text-secondary">Clearer hierarchy and a calmer surface.</span>
			</BeforeAfter.After>
			<BeforeAfter.Before class="bg-panel pad-md gap-sm">
				<span class="text-lg weight-600 text-muted">Original</span>
				<span class="text-sm text-muted">Flat list of everything at equal weight.</span>
			</BeforeAfter.Before>
			<BeforeAfter.Divider />
			<BeforeAfter.Handle />
		</BeforeAfter.Root>
	</PreviewStage>

	<PreviewStage
		demo="controlled"
		demos={demos}
		title="Controlled & Disabled"
		description="Bindable value synced to a Slider, with a disabled switch."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<BeforeAfter.Root frame="16-9" bind:value={controlled} disabled={locked}>
				<BeforeAfter.After class="bg-theme"></BeforeAfter.After>
				<BeforeAfter.Before class="bg-panel"></BeforeAfter.Before>
				<BeforeAfter.Divider />
				<BeforeAfter.Handle />
			</BeforeAfter.Root>
			<div class="row wrap ycenter gap-md wfull">
				<Slider.Root type="single" bind:value={controlled} min={0} max={100} class="grow min0" />
				<label class="row ycenter gap-sm text-sm text-secondary">
					<Switch.Root bind:checked={locked} />
					Disabled
				</label>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="frames"
		demos={demos}
		title="Frames"
		description="The same comparison in square, portrait, and wide aspect frames."
		align="top"
	>
		<div class="row wrap ytop gap-md">
			{#each DEMO_FRAMES as frame (frame)}
				<div class="box gap-xs">
					<BeforeAfter.Root {frame} class="wfull width-sm">
						<BeforeAfter.After class="bg-surface xcenter ycenter">
							<span class="text-xs text-muted">{frame}</span>
						</BeforeAfter.After>
						<BeforeAfter.Before class="bg-panel xcenter ycenter">
							<span class="text-xs text-secondary">{frame}</span>
						</BeforeAfter.Before>
						<BeforeAfter.Divider />
						<BeforeAfter.Handle size="h-xs" />
					</BeforeAfter.Root>
					<span class="text-xs text-muted">{frame}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
