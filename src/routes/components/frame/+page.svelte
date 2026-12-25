<script lang="ts">
	import { Frame } from '@fractaldesign/fractalsvelte-ui/frame';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/frame/api.md?raw';
	import comments from '../../../lib/components/frame/comments.md?raw';
	import demos from '../../../lib/components/frame/demos.md?raw';
</script>

<header class="page-header">
	<h1 class="page-title">Frame</h1>
	<p class="page-desc text-secondary">
		Aspect and surface frame primitive with optional inset, clipping and a caption bar.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="ratios"
		demos={demos}
		title="Aspect ratios"
		description="The registered .frame-* ladder: 1-1, 4-3, 16-9 and 3-4."
		align="top"
	>
		<div class="row wrap gap-md wfull">
			<Frame.Root ratio="1-1" class="width-sm">
				<Frame.Media>
					<div class="cover bg-main"></div>
				</Frame.Media>
			</Frame.Root>
			<Frame.Root ratio="4-3" class="width-sm">
				<Frame.Media>
					<div class="cover bg-panel"></div>
				</Frame.Media>
			</Frame.Root>
			<Frame.Root ratio="16-9" class="width-md">
				<Frame.Media>
					<div class="cover bg-surface"></div>
				</Frame.Media>
			</Frame.Root>
			<Frame.Root ratio="3-4" class="width-xs">
				<Frame.Media>
					<div class="cover bg-main"></div>
				</Frame.Media>
			</Frame.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="surface"
		demos={demos}
		title="Surface, shape and inset"
		description="Elevated surface, curved corners and a pad inset framing the media."
		align="top"
	>
		<div class="row wrap gap-md wfull">
			<Frame.Root ratio="16-9" surface="outlined" shape="curved" pad="pad-sm" class="width-md">
				<Frame.Media>
					<div class="cover bg-panel"></div>
				</Frame.Media>
			</Frame.Root>
			<Frame.Root ratio="1-1" surface="paneled" shape="mincurved" pad="pad-md" class="width-sm">
				<Frame.Media>
					<div class="cover bg-main"></div>
				</Frame.Media>
			</Frame.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="caption"
		demos={demos}
		title="Media with caption"
		description="Growable media region above an in-flow caption bar."
		align="top"
	>
		<div class="row wrap gap-md wfull">
			<Frame.Root ratio="4-3" pad="pad-sm" class="width-md">
				<Frame.Media>
					<div class="cover bg-main"></div>
				</Frame.Media>
				<Frame.Caption title="Dune (2021)" text="IMAX · 2.20:1" align="xleft" />
			</Frame.Root>
			<Frame.Root ratio="1-1" pad="pad-sm" class="width-sm">
				<Frame.Media>
					<div class="cover bg-panel"></div>
				</Frame.Media>
				<Frame.Caption title="Portrait" text="Centered" align="xcenter" />
			</Frame.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="free"
		demos={demos}
		title="Free-height surface"
		description="No ratio: the frame grows to content and clips with overflow-hidden."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Frame.Root pad="pad-md" surface="elevated">
				<div class="box gap-xs">
					<span class="weight-600 text-primary">Free surface</span>
					<span class="text-sm text-secondary">
						Height follows the content because no aspect class is applied; the box still clips
						its overflowing rounded corners.
					</span>
				</div>
			</Frame.Root>
			<Frame.Root pad="pad-none" clip={false} surface="outlined">
				<Frame.Media>
					<div class="pad-md bg-main min0">
						<span class="text-sm text-secondary">Clip disabled on this free frame.</span>
					</div>
				</Frame.Media>
			</Frame.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
