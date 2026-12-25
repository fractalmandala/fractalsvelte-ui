<script lang="ts">
	import { Video } from '@fractaldesign/fractalsvelte-ui/video';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/video/api.md?raw';
	import comments from '../../../lib/components/video/comments.md?raw';
	import demos from '../../../lib/components/video/demos.md?raw';
	import type { VideoFrame } from '@fractaldesign/fractalsvelte-ui/video';

	const CLIP = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
	const POSTER = '/avatar-demo.png';
	const FRAME_RATIOS: VideoFrame[] = ['4-3', '1-1', '3-4'];
</script>

<header class="page-header">
	<h1 class="page-title">Video</h1>
	<p class="page-desc text-secondary">
		Native video player framed with the `frame-*` recipes and an app-drawn control overlay.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic"
		description="A 16-9 player with the built-in play, time, seek, and mute overlay."
		align="top"
	>
		<div class="box gap-md wfull clamp-xl">
			<Video.Root src={CLIP} poster={POSTER} title="For Bigger Blazes" muted />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="frames"
		demos={demos}
		title="Aspect Frames"
		description="The same source cropped into the 4-3, 1-1, and 3-4 frames."
		align="top"
	>
		<div class="row wrap ytop gap-md">
			{#each FRAME_RATIOS as ratio (ratio)}
				<div class="box gap-xs wmin-sm">
					<Video.Root src={CLIP} poster={POSTER} {ratio} fit="cover" overlay={false} />
					<span class="text-xs text-muted">frame-{ratio}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="cards"
		demos={demos}
		title="Title And Caption"
		description="A square video card with a heading and a caption line."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Video.Root
				src={CLIP}
				poster={POSTER}
				ratio="1-1"
				fit="cover"
				title="Studio loop"
				caption="Muted autoplay with an overlay bar."
				muted
				width="width-full"
			/>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="native"
		demos={demos}
		title="Native Controls"
		description="Browser controls with the overlay disabled."
		align="top"
	>
		<div class="box gap-md wfull clamp-xl">
			<Video.Root src={CLIP} poster={POSTER} ratio="16-9" controls overlay={false} />
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
