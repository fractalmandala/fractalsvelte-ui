<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck, luCircle } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';
	import {
		CANVAS_COLORS,
		Canvas,
		type CanvasFrame,
		type CanvasTool
	} from '@fractaldesign/fractalsvelte-ui/canvas';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import Readout from '../../../workbench/Readout.svelte';
	import api from '../../../lib/components/canvas/api.md?raw';
	import comments from '../../../lib/components/canvas/comments.md?raw';
	import demos from '../../../lib/components/canvas/demos.md?raw';

	let tool = $state<CanvasTool>('pen');
	let width = $state(2);
	let color = $state<string>('text-primary');
	let count = $state(0);
	let locked = $state(false);

	const DEMO_FRAMES: CanvasFrame[] = ['1-1', '3-4', '16-9'];
</script>

<header class="page-header">
	<h1 class="page-title">Canvas</h1>
	<p class="page-desc text-secondary">
		A free-hand drawing stage with pen and eraser tools, history, and PNG export.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="drawing"
		demos={demos}
		title="Free Drawing"
		description="Draw with the pen; undo, redo, clear, and download the result as a PNG."
		align="top"
	>
		<Canvas.Root class="wfull measure-lg">
			<Canvas.Surface frame="16-9" />
			<Canvas.Toolbar align="end" class="wfull">
				<Canvas.ActionButton action="undo" />
				<Canvas.ActionButton action="redo" />
				<Canvas.ActionButton action="clear" />
				<Canvas.ActionButton action="download" />
			</Canvas.Toolbar>
		</Canvas.Root>
	</PreviewStage>

	<PreviewStage
		demo="tools"
		demos={demos}
		title="Pen, Eraser & Ink"
		description="Tool buttons switch the active pen; width and color drive every new stroke."
		align="top"
	>
		<Canvas.Root bind:tool strokeWidth={width} {color} class="wfull measure-lg">
			<Canvas.Surface frame="16-9" />
			<Canvas.Toolbar class="wfull">
				<Canvas.ToolButton tool="pen" />
				<Canvas.ToolButton tool="eraser" />
				{#each CANVAS_COLORS as ink (ink)}
					<Button.Root
						variant="ghost"
						size="h-sm"
						shape="round"
						class={ink}
						aria-label={'Ink: ' + ink}
						aria-pressed={color === ink}
						onclick={() => (color = ink)}
					>
						<Icon icon={color === ink ? luCheck : luCircle} size={14} />
					</Button.Root>
				{/each}
			</Canvas.Toolbar>
			<div class="row ycenter gap-md wfull">
				<span class="text-xs text-secondary">Width {width}px</span>
				<Slider.Root type="single" bind:value={width} min={1} max={12} class="grow min0" />
			</div>
		</Canvas.Root>
	</PreviewStage>

	<PreviewStage
		demo="frames"
		demos={demos}
		title="Frames"
		description="The board fills square, portrait, and wide frames without losing its strokes."
		align="top"
	>
		<div class="row wrap ytop gap-md wfull">
			{#each DEMO_FRAMES as frame (frame)}
				<div class="box gap-xs grow min0">
					<Canvas.Root>
						<Canvas.Surface {frame} />
					</Canvas.Root>
					<span class="text-xs text-muted">{frame}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="actions"
		demos={demos}
		title="History & Disabled"
		description="Every action button in one bar, with the stroke counter and a disabled switch."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<Canvas.Root bind:strokeCount={count} disabled={locked} class="wfull">
				<Canvas.Surface frame="4-3" cursor="move" />
				<Canvas.Toolbar align="center" class="wfull">
					<Canvas.ActionButton action="undo" />
					<Canvas.ActionButton action="redo" />
					<Canvas.ActionButton action="clear" />
					<Canvas.ActionButton action="download" fileName="sketch.png" />
				</Canvas.Toolbar>
			</Canvas.Root>
			<div class="row wrap ycenter gap-md wfull">
				<label class="row ycenter gap-sm text-sm text-secondary">
					<Switch.Root bind:checked={locked} />
					Disabled
				</label>
				<Readout label="Strokes" value={String(count)} />
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
