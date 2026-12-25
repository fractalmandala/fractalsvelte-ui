<script lang="ts">
	import { Code } from '@fractaldesign/fractalsvelte-ui/code';
	import type { CodeBorder, CodeSurface } from '@fractaldesign/fractalsvelte-ui/code';
	import type { ControlShape, Size, TextSize } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/code/api.md?raw';
	import comments from '../../../lib/components/code/comments.md?raw';
	import demos from '../../../lib/components/code/demos.md?raw';

	const SURFACES: readonly CodeSurface[] = [
		'state-hover',
		'state-selected',
		'paneled',
		'elevated',
		'outlined',
		'glass',
		'vacant'
	];
	const BORDERS: readonly CodeBorder[] = [
		'border-none',
		'border',
		'border-subtle',
		'border-strong',
		'border-dashed'
	];
	const SHAPES: readonly ControlShape[] = ['rect', 'mincurved', 'modern', 'curved', 'round'];
	const SIZES: readonly Size[] = ['h-xs', 'h-sm', 'h-md', 'h-bs', 'h-lg'];
	const TEXT_SIZES: readonly TextSize[] = ['text-xs', 'text-md', 'text-bs', 'text-xl'];
</script>

<header class="page-header">
	<h1 class="page-title">Code</h1>
	<p class="page-desc text-secondary">Inline code chips composed entirely from Fractalstyler tokens.</p>
</header>

<article class="page-content">
	<PreviewStage demo="inline" demos={demos} title="Inline" description="Code runs inside running copy and as a bare identifier list." align="top">
		<div class="box gap-md wfull">
			<p class="text-bs text-primary lh16">
				Tune <Code.Root>master.gain</Code.Root> before you push
				<Code.Root>limiter.threshold</Code.Root> up, otherwise
				<Code.Root>sidechain.enabled</Code.Root> ducks the whole bus.
			</p>
			<div class="row wrap ycenter gap-sm">
				<Code.Root>setFmRatio()</Code.Root>
				<Code.Root>wavetable.rs</Code.Root>
				<Code.Root>0.62</Code.Root>
				<Code.Root class="text-theme">midi::note_on</Code.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage demo="surfaces" demos={demos} title="Surfaces" description="The surface axis, control states included." align="top">
		<div class="row wrap ycenter gap-md">
			{#each SURFACES as surface (surface)}
				<Code.Root {surface}>{surface}</Code.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="borders" demos={demos} title="Borders" description="Ring weights around the chip." align="top">
		<div class="row wrap ycenter gap-md">
			{#each BORDERS as border (border)}
				<Code.Root surface="paneled" {border}>{border}</Code.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="shapes" demos={demos} title="Shapes" description="Radius, height rung and font step composed together." align="top">
		<div class="box gap-md wfull">
			<div class="row wrap ycenter gap-sm">
				{#each SHAPES as shape (shape)}
					<Code.Root {shape}>{shape}</Code.Root>
				{/each}
			</div>
			<div class="row wrap ycenter gap-sm">
				{#each SIZES as size (size)}
					<Code.Root surface="outlined" {size}>{size}</Code.Root>
				{/each}
			</div>
			<div class="row wrap ycenter gap-sm">
				{#each TEXT_SIZES as textSize (textSize)}
					<Code.Root surface="state-hover" {textSize}>{textSize}</Code.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
