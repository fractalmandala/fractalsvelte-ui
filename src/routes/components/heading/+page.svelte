<script lang="ts">
	import { Heading } from '@fractaldesign/fractalsvelte-ui/heading';
	import type {
		HeadingLevel,
		HeadingTextSize,
		HeadingTracking,
		HeadingWeight
	} from '@fractaldesign/fractalsvelte-ui/heading';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/heading/api.md?raw';
	import comments from '../../../lib/components/heading/comments.md?raw';
	import demos from '../../../lib/components/heading/demos.md?raw';

	const LEVELS: readonly HeadingLevel[] = [1, 2, 3, 4, 5, 6];
	const SIZES: readonly HeadingTextSize[] = ['text-md', 'text-xl', 'text-3xl', 'text-5xl'];
	const WEIGHTS: readonly HeadingWeight[] = ['weight-300', 'weight-500', 'weight-800'];
	const TRACKINGS: readonly HeadingTracking[] = ['ls-tight-xl', 'ls-wide-bs', 'ls-wide-xl'];
</script>

<header class="page-header">
	<h1 class="page-title">Heading</h1>
	<p class="page-desc text-secondary">Semantic heading levels dressed from the type scale.</p>
</header>

<article class="page-content">
	<PreviewStage demo="levels" demos={demos} title="Levels" description="Every level and the native tag it renders." align="top">
		<div class="box gap-md wfull">
			{#each LEVELS as level (level)}
				<div class="row wrap ybot gap-md min0">
					<Heading.Root {level}>Level {level} heading</Heading.Root>
					<span class="text-sm text-muted font-mono">h{level}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="scale" demos={demos} title="Visual scale" description="size moves the look without moving the tag." align="top">
		<div class="box gap-md wfull">
			{#each LEVELS as level (level)}
				<div class="row wrap ybot gap-md min0">
					<Heading.Root level={3} size={level}>h3 styled as level {level}</Heading.Root>
					<span class="text-sm text-muted font-mono">level 3 · size {level}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="overrides" demos={demos} title="Overrides" description="Explicit textSize, weight and tracking replace the per-level defaults." align="top">
		<div class="box gap-lg wfull">
			<div class="box gap-sm wfull">
				{#each SIZES as textSize (textSize)}
					<Heading.Root level={4} {textSize} weight="weight-700">{textSize}</Heading.Root>
				{/each}
			</div>
			<div class="box gap-sm wfull">
				{#each WEIGHTS as weight (weight)}
					<Heading.Root level={4} textSize="text-2xl" {weight}>{weight}</Heading.Root>
				{/each}
			</div>
			<div class="box gap-sm wfull">
				{#each TRACKINGS as tracking (tracking)}
					<Heading.Root level={4} textSize="text-2xl" weight="weight-700" {tracking}>
						{tracking}
					</Heading.Root>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage demo="eyebrow" demos={demos} title="Eyebrow" description="A small visual level, wide tracking and uppercase through class." align="top">
		<div class="box gap-sm wfull">
			<Heading.Root level={2} size={6} tracking="ls-wide-xl" class="tt-u text-secondary">
				Release notes
			</Heading.Root>
			<Heading.Root level={2} class="ls-tight-lg">Nothing was letter-spaced by hand</Heading.Root>
			<p class="text-bs text-secondary lh16">
				The eyebrow keeps its h2 in the document outline while reading as a label.
			</p>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
