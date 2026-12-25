<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';
	import { ImageCropper } from '@fractaldesign/fractalsvelte-ui/image-cropper';
	import type { CropperAspect, CropperRotate } from '@fractaldesign/fractalsvelte-ui/image-cropper';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import Readout from '../../../workbench/Readout.svelte';
	import api from '../../../lib/components/image-cropper/api.md?raw';
	import comments from '../../../lib/components/image-cropper/comments.md?raw';
	import demos from '../../../lib/components/image-cropper/demos.md?raw';

	const ASPECT_DEMOS: CropperAspect[] = ['3-4', '1-1'];

	let crop = $state<{ x: number; y: number; width: number; height: number }>();
	let zoom = $state(1);
	let rotate = $state<CropperRotate>(0);

	const cropText = $derived(
		crop
			? `${crop.x.toFixed(2)} · ${crop.y.toFixed(2)} · ${crop.width.toFixed(2)} × ${crop.height.toFixed(2)}`
			: 'unset'
	);
</script>

<header class="page-header">
	<h1 class="page-title">Image Cropper</h1>
	<p class="page-desc text-secondary">
		Select-style crop rectangle with corner handles, pan, zoom, quarter turns, scrim, and a
		rule-of-thirds grid.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="free"
		demos={demos}
		title="Free Crop"
		description="Drag the image to pan, the rectangle to move, a corner handle to resize."
		align="top"
	>
		<ImageCropper.Root class="wfull measure-lg">
			<ImageCropper.Viewport frame="16-9" shape="modern">
				<ImageCropper.Image src="/avatar-demo.png" alt="Demo portrait to crop" />
				<ImageCropper.Selection>
					<ImageCropper.Handle corner="top-left" />
					<ImageCropper.Handle corner="top-right" />
					<ImageCropper.Handle corner="bottom-left" />
					<ImageCropper.Handle corner="bottom-right" />
				</ImageCropper.Selection>
			</ImageCropper.Viewport>
		</ImageCropper.Root>
	</PreviewStage>

	<PreviewStage
		demo="aspects"
		demos={demos}
		title="Aspect Locks"
		description="Portrait 3-4 and square 1-1 locks; the crop keeps its ratio while resizing."
		align="top"
	>
		<div class="row wrap ytop gap-md">
			{#each ASPECT_DEMOS as lock (lock)}
				<div class="box gap-xs width-sm">
					<ImageCropper.Root aspect={lock} class="wfull">
						<ImageCropper.Viewport height="h-xl" shape="modern">
							<ImageCropper.Image src="/avatar-demo.png" alt="Demo portrait to crop" />
							<ImageCropper.Selection>
								<ImageCropper.Handle corner="top-left" />
								<ImageCropper.Handle corner="top-right" />
								<ImageCropper.Handle corner="bottom-left" />
								<ImageCropper.Handle corner="bottom-right" />
							</ImageCropper.Selection>
						</ImageCropper.Viewport>
					</ImageCropper.Root>
					<span class="text-xs text-muted">{lock}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="grid"
		demos={demos}
		title="Grid & Scrim"
		description="Rule-of-thirds lines inside the selection and a scrim over everything outside it."
		align="top"
	>
		<ImageCropper.Root aspect="4-3" grid scrim class="wfull measure-md">
			<ImageCropper.Viewport height="h-xl">
				<ImageCropper.Image src="/avatar-demo.png" alt="Demo portrait to crop" />
				<ImageCropper.Selection>
					<ImageCropper.Handle corner="top-left" />
					<ImageCropper.Handle corner="top-right" />
					<ImageCropper.Handle corner="bottom-left" />
					<ImageCropper.Handle corner="bottom-right" />
				</ImageCropper.Selection>
			</ImageCropper.Viewport>
		</ImageCropper.Root>
	</PreviewStage>

	<PreviewStage
		demo="controls"
		demos={demos}
		title="Zoom, Rotate & Output"
		description="Zoom bound to a Slider, quarter-turn stepper, and the live normalized crop."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<ImageCropper.Root bind:crop bind:zoom bind:rotate aspect="1-1" class="wfull">
				<ImageCropper.Viewport height="h-xl">
					<ImageCropper.Image src="/avatar-demo.png" alt="Demo portrait to crop" />
					<ImageCropper.Selection>
						<ImageCropper.Handle corner="top-left" />
						<ImageCropper.Handle corner="top-right" />
						<ImageCropper.Handle corner="bottom-left" />
						<ImageCropper.Handle corner="bottom-right" />
					</ImageCropper.Selection>
				</ImageCropper.Viewport>
			</ImageCropper.Root>
			<div class="row wrap ycenter gap-md wfull">
				<Slider.Root
					type="single"
					bind:value={zoom}
					min={1}
					max={4}
					step={0.1}
					class="grow min0"
				/>
				<Button.Root
					type="button"
					variant="outline"
					size="h-md"
					onclick={() => (rotate = (((rotate + 90) % 360) as CropperRotate))}
				>
					Rotate 90
				</Button.Root>
				<span class="font-mono text-xs tabular-nums text-secondary">{rotate}°</span>
			</div>
			<Readout label="Crop (x · y · w × h)" value={cropText} />
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
