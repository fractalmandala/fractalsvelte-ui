<script lang="ts">
	import { Container } from '@fractaldesign/fractalsvelte-ui/container';
	import type { Measure } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/container/api.md?raw';
	import comments from '../../../lib/components/container/comments.md?raw';
	import demos from '../../../lib/components/container/demos.md?raw';

	const SIZES: readonly Measure[] = ['measure-sm', 'measure-xl', 'measure-3xl'];
</script>

<header class="page-header">
	<h1 class="page-title">Container</h1>
	<p class="page-desc text-secondary">Centred wrapper clamping content to a measure.</p>
</header>

<article class="page-content">
	<PreviewStage demo="sizes" demos={demos} title="Sizes" description="Containers clamped at different measure steps, each centred." align="top">
		<div class="box gap-lg wfull">
			{#each SIZES as size (size)}
				<Container.Root {size}>
					<div class="elevated modern pad-md text-sm wfull">{size}</div>
				</Container.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="fluid" demos={demos} title="Fluid" description="measure-full drops the clamp and fills the line." align="top">
		<Container.Root size="measure-full">
			<div class="elevated modern pad-md text-sm wfull">Full-bleed content, capped only by the page.</div>
		</Container.Root>
	</PreviewStage>

	<PreviewStage demo="stacking" demos={demos} title="Stacking" description="Gap and pad composing inside a container." align="top">
		<Container.Root size="measure-lg" gap="gap-md" pad="pad-lg">
			<div class="elevated modern pad-md text-sm">First block</div>
			<div class="elevated modern pad-md text-sm">Second block</div>
			<div class="elevated modern pad-md text-sm">Third block</div>
		</Container.Root>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
