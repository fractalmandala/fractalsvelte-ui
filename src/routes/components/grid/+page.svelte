<script lang="ts">
	import { Grid } from '@fractaldesign/fractalsvelte-ui/grid';
	import type { GridCols } from '@fractaldesign/fractalsvelte-ui/grid';
	import type { Gap } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/grid/api.md?raw';
	import comments from '../../../lib/components/grid/comments.md?raw';
	import demos from '../../../lib/components/grid/demos.md?raw';

	const COLUMNS: readonly GridCols[] = [2, 3, 4];
	const GAPS: readonly Gap[] = ['gap-xs', 'gap-bs', 'gap-xl'];
</script>

<header class="page-header">
	<h1 class="page-title">Grid</h1>
	<p class="page-desc text-secondary">Responsive CSS grid with explicit tracks and spanning cells.</p>
</header>

<article class="page-content">
	<PreviewStage demo="columns" demos={demos} title="Columns" description="Two, three and four track grids; each folds down on narrow viewports." align="top">
		<div class="box gap-lg wfull">
			{#each COLUMNS as cols (cols)}
				<Grid.Root {cols}>
					{#each Array(cols) as _, index}
						<div class="elevated modern pad-md text-sm">Cell {index + 1}</div>
					{/each}
				</Grid.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="spans" demos={demos} title="Spans" description="Grid.Cell spanning several tracks of a six column grid." align="top">
		<Grid.Root cols={6}>
			<Grid.Cell span={4}>
				<div class="elevated modern pad-md text-sm wfull">Span four</div>
			</Grid.Cell>
			<Grid.Cell span={2}>
				<div class="elevated modern pad-md text-sm wfull">Span two</div>
			</Grid.Cell>
			<Grid.Cell span={3}>
				<div class="elevated modern pad-md text-sm wfull">Span three</div>
			</Grid.Cell>
			<Grid.Cell span={3}>
				<div class="elevated modern pad-md text-sm wfull">Span three</div>
			</Grid.Cell>
		</Grid.Root>
	</PreviewStage>

	<PreviewStage demo="gaps" demos={demos} title="Gaps" description="Gap steps between the cells of a four track grid." align="top">
		<div class="box gap-lg wfull">
			{#each GAPS as gap (gap)}
				<Grid.Root cols={4} {gap}>
					{#each [1, 2, 3, 4] as n (n)}
						<div class="elevated modern pad-sm text-xs wfull">{gap}</div>
					{/each}
				</Grid.Root>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
