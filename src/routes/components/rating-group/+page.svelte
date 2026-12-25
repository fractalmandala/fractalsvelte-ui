<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { RatingGroup } from '@fractaldesign/fractalsvelte-ui/rating-group';
	import { TONES, type Size } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/rating-group/api.md?raw';
	import comments from '../../../lib/components/rating-group/comments.md?raw';
	import demos from '../../../lib/components/rating-group/demos.md?raw';

	const DEMO_SIZES: readonly Size[] = ['h-sm', 'h-md', 'h-bs', 'h-lg'];

	let rating = $state(4);
	let halfRating = $state(3.5);
</script>

<header class="page-header">
	<h1 class="page-title">Rating Group</h1>
	<p class="page-desc text-secondary">
		Keyboard and pointer star rating control supporting full and half-star increments.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="interactive"
		demos={demos}
		title="Interactive"
		description="Click stars or navigate with arrow keys and reset back to zero."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			<RatingGroup.Root bind:value={rating} max={5} aria-label="Package rating" />
			<span class="px-sm py-xs round text-xs weight-500 tabular-nums" data-tone="info">
				{rating} / 5
			</span>
			<Button.Root size="h-bs" variant="outline" onclick={() => (rating = 0)}>
				Reset
			</Button.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="half-stars"
		demos={demos}
		title="Half Stars"
		description="Setting allowHalf lets users pick 0.5 increments by clicking left or right halves."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-md">
			<RatingGroup.Root
				bind:value={halfRating}
				max={5}
				allowHalf
				aria-label="Half-star rating"
			/>
			<span class="px-sm py-xs round text-xs weight-500 tabular-nums" data-tone="neutral">
				{halfRating} / 5
			</span>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="Star hit-area and icon scaling across h-sm, h-md, h-bs, and h-lg."
		align="top"
	>
		<div class="box gap-md xcenter">
			{#each DEMO_SIZES as size (size)}
				<div class="row ycenter gap-md">
					<span class="text-xs font-mono text-secondary">{size}</span>
					<RatingGroup.Root value={4} max={5} {size} aria-label={`${size} rating`} />
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones"
		description="Active star tint across all five status tones."
		align="top"
	>
		<div class="box gap-md xcenter">
			{#each TONES as tone (tone)}
				<div class="row ycenter gap-md">
					<span class="text-xs font-mono text-secondary">{tone}</span>
					<RatingGroup.Root value={4} max={5} {tone} aria-label={`${tone} rating`} />
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="states"
		demos={demos}
		title="Readonly & Disabled"
		description="Interactive control alongside readonly and disabled states."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl">
			<div class="box gap-sm xcenter">
				<span class="text-xs text-secondary">Interactive</span>
				<RatingGroup.Root value={4} max={5} aria-label="Interactive rating" />
			</div>
			<div class="box gap-sm xcenter">
				<span class="text-xs text-secondary">Readonly</span>
				<RatingGroup.Root value={4} max={5} readonly aria-label="Readonly rating" />
			</div>
			<div class="box gap-sm xcenter">
				<span class="text-xs text-muted">Disabled</span>
				<RatingGroup.Root value={3} max={5} disabled aria-label="Disabled rating" />
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
