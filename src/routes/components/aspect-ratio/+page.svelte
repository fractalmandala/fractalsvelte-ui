<script lang="ts">
	import { AspectRatio } from '@fractaldesign/fractalsvelte-ui/aspect-ratio';
	import { CONTAINER_SHAPES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/aspect-ratio/api.md?raw';
	import comments from '../../../lib/components/aspect-ratio/comments.md?raw';
	import demos from '../../../lib/components/aspect-ratio/demos.md?raw';

	const RATIOS = [
		{ label: '16 / 9', value: 16 / 9 },
		{ label: '4 / 3', value: 4 / 3 },
		{ label: '1 / 1', value: 1 },
		{ label: '3 / 4', value: 3 / 4 }
	] as const;
</script>

<header class="page-header">
	<h1 class="page-title">Aspect Ratio</h1>
	<p class="page-desc text-secondary">
		Responsive container locking child media and frames to an exact width-to-height ratio.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="ratios"
		demos={demos}
		title="Ratios"
		description="Frames locked to 16 / 9, 4 / 3, 1 / 1, and 3 / 4 inside matching widths."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-lg wfull">
			{#each RATIOS as item (item.label)}
				<div class="box gap-sm xcenter width-xs">
					<AspectRatio.Root ratio={item.value}>
						<div class="full row xcenter ycenter font-mono text-sm text-secondary">
							{item.label}
						</div>
					</AspectRatio.Root>
					<span class="text-xs font-mono text-secondary">{item.label}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="shapes"
		demos={demos}
		title="Shapes"
		description="Container corner shapes from rect to curved applied to 16 / 9 frames."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-lg wfull">
			{#each CONTAINER_SHAPES as shape (shape)}
				<div class="box gap-sm xcenter width-xs">
					<AspectRatio.Root ratio={16 / 9} {shape}>
						<div class="full row xcenter ycenter font-mono text-sm text-secondary">
							{shape}
						</div>
					</AspectRatio.Root>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="media-cover"
		demos={demos}
		title="Media Cover"
		description="Cover-fit image cropped cleanly inside 16 / 9 and 1 / 1 frames."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl wfull">
			<div class="box gap-sm xcenter width-sm">
				<AspectRatio.Root ratio={16 / 9}>
					<img src="/avatar-demo.png" alt="Widescreen media frame" class="full fit-cover" />
				</AspectRatio.Root>
				<span class="text-xs font-mono text-secondary">16 / 9 cover</span>
			</div>

			<div class="box gap-sm xcenter width-xs">
				<AspectRatio.Root ratio={1}>
					<img src="/avatar-demo.png" alt="Square media frame" class="full fit-cover" />
				</AspectRatio.Root>
				<span class="text-xs font-mono text-secondary">1 / 1 cover</span>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
