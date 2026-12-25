<script lang="ts">
	import { ScrollArea, type ScrollAreaRootProps } from '@fractaldesign/fractalsvelte-ui/scroll-area';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/scroll-area/api.md?raw';
	import comments from '../../../lib/components/scroll-area/comments.md?raw';
	import demos from '../../../lib/components/scroll-area/demos.md?raw';

	const TAGS = Array.from({ length: 24 }, (_, idx) => `v0.1.${idx} — Release tag`);
	const VISIBILITY_TYPES: readonly NonNullable<ScrollAreaRootProps['type']>[] = [
		'hover',
		'scroll',
		'auto',
		'always'
	];
	const HORIZONTAL_CARDS = Array.from({ length: 10 }, (_, idx) => `Module ${idx + 1}`);
</script>

<header class="page-header">
	<h1 class="page-title">Scroll Area</h1>
	<p class="page-desc text-secondary">
		Custom cross-browser scrollbar tracks and thumbs around native scrollable viewports.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="vertical"
		demos={demos}
		title="Vertical"
		description="Fixed-height scrollable list with a custom vertical track and thumb."
		align="top"
	>
		<div class="relative wfull width-md border modern overflow-hidden bg-panel">
			<div class="width-xs square pointer-none" aria-hidden="true"></div>
			<div class="cover">
				<ScrollArea.Root type="always" class="full">
					<ScrollArea.Viewport>
						<div class="box pad-md pr-lg">
							{#each TAGS as tag, index (tag)}
								<div
									class={[
										'py-sm text-sm text-primary',
										index === TAGS.length - 1 ? '' : 'bb-sub'
									]}
								>
									{tag}
								</div>
							{/each}
						</div>
					</ScrollArea.Viewport>
					<ScrollArea.Scrollbar orientation="vertical" />
				</ScrollArea.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="horizontal"
		demos={demos}
		title="Horizontal"
		description="Horizontally scrolling item strip with a custom bottom scrollbar."
		align="top"
	>
		<div class="relative wfull width-md border modern overflow-hidden bg-panel">
			<div class="box py-xl pointer-none" aria-hidden="true">
				<div class="h-md"></div>
			</div>
			<div class="cover">
				<ScrollArea.Root type="always" class="full">
					<ScrollArea.Viewport>
						<div class="row ycenter gap-sm pad-md pb-lg">
							{#each HORIZONTAL_CARDS as card (card)}
								<div class="pad-sm mincurved border bg-surface text-xs font-mono shrink-0">
									{card}
								</div>
							{/each}
						</div>
					</ScrollArea.Viewport>
					<ScrollArea.Scrollbar orientation="horizontal" />
				</ScrollArea.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="both-axes"
		demos={demos}
		title="Both Axes"
		description="Two-dimensional scrolling matrix using vertical, horizontal, and corner tracks."
		align="top"
	>
		<div class="relative wfull width-md border modern overflow-hidden bg-panel">
			<div class="width-xs square pointer-none" aria-hidden="true"></div>
			<div class="cover">
				<ScrollArea.Root type="always" class="full">
					<ScrollArea.Viewport>
						<div class="box gap-sm pad-md pr-xl pb-xl wmax">
							{#each Array.from({ length: 14 }, (_, rowIdx) => rowIdx) as rowIdx (rowIdx)}
								<div class="row gap-sm">
									{#each Array.from({ length: 10 }, (_, colIdx) => colIdx) as colIdx (colIdx)}
										<div class="pad-sm mincurved border bg-surface text-xs font-mono shrink-0">
											R{rowIdx + 1}:C{colIdx + 1}
										</div>
									{/each}
								</div>
							{/each}
						</div>
					</ScrollArea.Viewport>
					<ScrollArea.Scrollbar orientation="vertical" />
					<ScrollArea.Scrollbar orientation="horizontal" />
					<ScrollArea.Corner />
				</ScrollArea.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="visibility-types"
		demos={demos}
		title="Scrollbar Visibility Modes"
		description="Compare hover, scroll, auto, and always scrollbar visibility behaviors."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-lg wfull">
			{#each VISIBILITY_TYPES as scrollType (scrollType)}
				<div class="box gap-sm xcenter width-xs">
					<span class="text-xs font-mono text-secondary">{scrollType}</span>
					<div class="relative wfull border modern overflow-hidden bg-panel">
						<div class="width-xs square pointer-none" aria-hidden="true"></div>
						<div class="cover">
							<ScrollArea.Root type={scrollType} class="full">
								<ScrollArea.Viewport>
									<div class="box pad-sm pr-lg gap-sm">
										{#each TAGS.slice(0, 12) as item (item)}
											<div class="text-xs text-primary">{item}</div>
										{/each}
									</div>
								</ScrollArea.Viewport>
								<ScrollArea.Scrollbar orientation="vertical" />
							</ScrollArea.Root>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
