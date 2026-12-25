<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luImage } from '@fractaldesign/icons/lucide';
	import { SHAPES, type Shape } from '@fractaldesign/fractalsvelte-ui/tokens';
	import { Image, IMAGE_FITS, type ImageFrame } from '@fractaldesign/fractalsvelte-ui/image';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/image/api.md?raw';
	import comments from '../../../lib/components/image/comments.md?raw';
	import demos from '../../../lib/components/image/demos.md?raw';

	const DEMO_FRAMES: ImageFrame[] = ['1-1', '16-9', '4-3'];
	const CROP_SHAPES: Shape[] = ['rect', 'modern', 'round'];
</script>

<header class="page-header">
	<h1 class="page-title">Image</h1>
	<p class="page-desc text-secondary">Lazy-loaded media with aspect frames, fit modes and a placeholder state.</p>
</header>

<article class="page-content">
	<PreviewStage demo="fit" demos={demos} title="Fit" description="The same photo in a 4-3 frame with each object-fit mode." align="top">
		<div class="row wrap ytop gap-md">
			{#each IMAGE_FITS as fit (fit)}
				<div class="box gap-xs">
					<Image.Root src="/avatar-demo.png" alt="Demo portrait" frame="4-3" width="width-md" {fit} />
					<span class="text-xs text-muted">{fit}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="frames" demos={demos} title="Frames" description="Square, wide and classic aspect frames at a fixed width." align="top">
		<div class="row wrap ycenter gap-md">
			{#each DEMO_FRAMES as frame (frame)}
				<div class="box gap-xs">
					<Image.Root src="/avatar-demo.png" alt="Demo portrait" {frame} width="width-sm" />
					<span class="text-xs text-muted">{frame}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="shapes" demos={demos} title="Shapes" description="Shape radius steps applied to a square image." align="top">
		<div class="row wrap ycenter gap-md">
			{#each CROP_SHAPES as shape (shape)}
				<div class="box gap-xs">
					<Image.Root src="/avatar-demo.png" alt="Demo portrait" frame="1-1" width="width-sm" {shape} />
					<span class="text-xs text-muted">{shape}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="placeholder" demos={demos} title="Placeholder" description="A failed source shows the alt-text placeholder, or a custom fallback snippet." align="top">
		<div class="row wrap ycenter gap-md">
			<div class="box gap-xs">
				<Image.Root src="/missing-photo.png" alt="Studio portrait" frame="4-3" width="width-md" />
				<span class="text-xs text-muted">default</span>
			</div>
			<div class="box gap-xs">
				<Image.Root src="/missing-photo.png" alt="Studio portrait" frame="4-3" width="width-md">
					{#snippet fallback()}
						<div class="box xcenter ycenter gap-xs">
							<Icon icon={luImage} size={18} />
							<span>Image unavailable</span>
						</div>
					{/snippet}
				</Image.Root>
				<span class="text-xs text-muted">fallback snippet</span>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
