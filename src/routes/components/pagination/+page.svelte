<script lang="ts">
	import { Pagination } from '@fractaldesign/fractalsvelte-ui/pagination';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/pagination/api.md?raw';
	import comments from '../../../lib/components/pagination/comments.md?raw';
	import demos from '../../../lib/components/pagination/demos.md?raw';

	let basicPage = $state(1);
	let compactSiblingPage = $state(6);
	let wideSiblingPage = $state(6);
	let customPage = $state(3);
	let boundaryStart = $state(1);
	let boundaryEnd = $state(8);

	const TOTAL_ITEMS = 120;
	const PER_PAGE = 10;
	const rangeStart = $derived((basicPage - 1) * PER_PAGE + 1);
	const rangeEnd = $derived(Math.min(TOTAL_ITEMS, basicPage * PER_PAGE));
</script>

<header class="page-header">
	<h1 class="page-title">Pagination</h1>
	<p class="page-desc text-secondary">
		Accessible page selector with automatic ellipsis calculation, boundary buttons, and range
		state.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic Pagination"
		description="Default auto-rendered bar showing Prev, Page numbers, Ellipsis, Next, and live range."
		align="top"
	>
		<div class="box gap-md xcenter">
			<Pagination.Root count={TOTAL_ITEMS} perPage={PER_PAGE} bind:page={basicPage} />

			<div class="row ycenter gap-sm text-xs font-mono text-secondary tabular-nums">
				<span>Showing {rangeStart}–{rangeEnd} of {TOTAL_ITEMS} (page {basicPage})</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sibling-count"
		demos={demos}
		title="Sibling Window Comparison"
		description="Compare narrow siblingCount={0} against wide siblingCount={2} windows around page 6."
		align="top"
	>
		<div class="box gap-lg xcenter">
			<div class="box gap-sm xcenter">
				<span class="text-xs font-mono text-secondary">siblingCount = 0</span>
				<Pagination.Root count={150} perPage={10} siblingCount={0} bind:page={compactSiblingPage} />
			</div>

			<div class="box gap-sm xcenter">
				<span class="text-xs font-mono text-secondary">siblingCount = 2</span>
				<Pagination.Root count={150} perPage={10} siblingCount={2} bind:page={wideSiblingPage} />
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="custom-layout"
		demos={demos}
		title="Custom Layout Snippet"
		description="Override the child snippet for text Prev/Next buttons and an inline range summary."
		align="top"
	>
		<Pagination.Root count={96} perPage={8} bind:page={customPage}>
			{#snippet children({ pages, range, currentPage })}
				<div class="box gap-md xcenter">
					<div class="row wrap xcenter ycenter gap-sm">
						<Pagination.PrevButton>Previous</Pagination.PrevButton>
						{#each pages as page (page.key)}
							{#if page.type === 'page'}
								<Pagination.Page {page} />
							{/if}
						{/each}
						<Pagination.NextButton>Next</Pagination.NextButton>
					</div>
					<span class="text-xs font-mono text-secondary tabular-nums">
						Page {currentPage} · items {range.start + 1}–{range.end}
					</span>
				</div>
			{/snippet}
		</Pagination.Root>
	</PreviewStage>

	<PreviewStage
		demo="compact-and-boundaries"
		demos={demos}
		title="Boundary States"
		description="First and last page states disable PrevButton and NextButton automatically."
		align="top"
	>
		<div class="box gap-lg xcenter">
			<div class="box gap-sm xcenter">
				<span class="text-xs font-mono text-secondary">First page (Prev disabled)</span>
				<Pagination.Root count={80} perPage={10} bind:page={boundaryStart} />
			</div>

			<div class="box gap-sm xcenter">
				<span class="text-xs font-mono text-secondary">Last page (Next disabled)</span>
				<Pagination.Root count={80} perPage={10} bind:page={boundaryEnd} />
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
