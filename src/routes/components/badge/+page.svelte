<script lang="ts">
	import { Badge } from '@fractaldesign/fractalsvelte-ui/badge';
	import { CONTROL_SHAPES, TONES, type Variant } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/badge/api.md?raw';
	import comments from '../../../lib/components/badge/comments.md?raw';
	import demos from '../../../lib/components/badge/demos.md?raw';

	const SAMPLE_VARIANTS: readonly Variant[] = ['primary', 'secondary', 'themed', 'outline', 'neutral'];
</script>

<header class="page-header">
	<h1 class="page-title">Badge</h1>
	<p class="page-desc text-secondary">Compact pill for tags, counts, and status labels.</p>
</header>

<article class="page-content">
	<PreviewStage demo="variants" demos={demos} title="Variants" description="Core badge variants." align="top">
		<div class="row wrap xcenter ycenter gap-sm">
			{#each SAMPLE_VARIANTS as variant (variant)}
				<Badge.Root {variant}>{variant}</Badge.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="tones" demos={demos} title="Tones" description="Semantic status tones." align="top">
		<div class="row wrap xcenter ycenter gap-sm">
			{#each TONES as tone (tone)}
				<Badge.Root {tone}>{tone}</Badge.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="shapes" demos={demos} title="Shapes" description="Control radius steps." align="top">
		<div class="row wrap xcenter ycenter gap-sm">
			{#each CONTROL_SHAPES as shape (shape)}
				<Badge.Root variant="outline" {shape}>{shape}</Badge.Root>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
