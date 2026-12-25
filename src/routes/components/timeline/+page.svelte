<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Timeline, type TimelineItemState } from '@fractaldesign/fractalsvelte-ui/timeline';
	import { Icon } from '@fractaldesign/icons';
	import { luGitCommitHorizontal, luRocket, luTriangleAlert } from '@fractaldesign/icons/lucide';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/timeline/api.md?raw';
	import comments from '../../../lib/components/timeline/comments.md?raw';
	import demos from '../../../lib/components/timeline/demos.md?raw';

	let activity = $state<string[]>([]);

	function note(entry: string) {
		activity = [...activity, entry];
	}
</script>

{#snippet ordinalBadge(state: TimelineItemState)}
	<span
		class="row xcenter ycenter shrink-0 h-sm mincurved bg-panel border-subtle text-xs tabular-nums weight-500 text-secondary"
	>
		{state.ordinal}
	</span>
{/snippet}

<header class="page-header">
	<h1 class="page-title">Timeline</h1>
	<p class="page-desc text-secondary">
		Ruled event log: an ordered list of dated items with beads, tone accents and optional payload
		panels.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="vertical"
		demos={demos}
		title="Vertical"
		description="Default ruled column with dot markers, tone accents, a current event and mono timestamps."
		align="top"
	>
		<Timeline.Root label="Release history" textSize="text-sm" spacing="lg">
			<Timeline.Item
				date="2026-10-07 08:20"
				datetime="2026-10-07T08:20:00Z"
				title="Pipeline tokens"
				description="Shared surface and tone recipes landed for every collection family."
				tone="neutral"
			/>
			<Timeline.Item
				date="2026-11-04 09:12"
				datetime="2026-11-04T09:12:00Z"
				title="v4.2.0 shipped"
				description="Rolling release with the reworked shell chrome."
				tone="success"
			/>
			<Timeline.Item
				date="2026-11-18 14:40"
				datetime="2026-11-18T14:40:00Z"
				title="v4.3.0-rc.1"
				description="Release candidate published to the staging channel."
				tone="info"
				current
			/>
			<Timeline.Item
				date="2026-12-02 11:05"
				datetime="2026-12-02T11:05:00Z"
				title="Migration window"
				description="Legacy token aliases are dropped in this window."
				tone="warning"
			/>
			<Timeline.Item
				date="2026-12-16 18:00"
				datetime="2026-12-16T18:00:00Z"
				title="Winter cut failed"
				description="Backfilled after the signing step timed out twice."
				tone="danger"
			/>
		</Timeline.Root>
	</PreviewStage>

	<PreviewStage
		demo="numbered"
		demos={demos}
		title="Numbered & Dense"
		description="Numbered ordinal beads with dense copy, a dashed connector and a tighter rhythm."
		align="top"
	>
		<Timeline.Root
			label="Build pipeline"
			marker="number"
			line="dashed"
			dense
			spacing="sm"
			textSize="text-xs"
		>
			<Timeline.Item title="Checkout" description="Source fetched with the pinned lockfile." />
			<Timeline.Item title="Typecheck" description="Zero deviations across the workspace." tone="success" />
			<Timeline.Item
				title="Gate"
				description="Registry, comment and api.md checks per family."
				tone="info"
				current
			/>
			<Timeline.Item title="Bundle" description="Client and server targets emitted." tone="neutral" />
			<Timeline.Item title="Publish" description=" npm link cut for the next wave." tone="neutral" />
		</Timeline.Root>
	</PreviewStage>

	<PreviewStage
		demo="horizontal"
		demos={demos}
		title="Horizontal"
		description="Same events along a wrapping row, where the connector runs between beads."
		align="top"
	>
		<Timeline.Root orientation="horizontal" label="Order fulfilment" spacing="md" textSize="text-sm">
			<Timeline.Item
				title="Ordered"
				date="Mon 09:04"
				description="Cart captured and paid."
				tone="success"
			/>
			<Timeline.Item title="Packed" date="Tue 16:30" description="Sealed at the north depot." tone="info" />
			<Timeline.Item
				title="In transit"
				date="Wed 07:12"
				description="Two hubs remaining."
				tone="info"
				current
			/>
			<Timeline.Item title="Delivered" date="ETA Fri" description="Signature required." tone="neutral" />
		</Timeline.Root>
	</PreviewStage>

	<PreviewStage
		demo="cards"
		demos={demos}
		title="Content Panels"
		description="Timeline.Content panels with explicit date, title and description rows plus a custom marker snippet."
		align="top"
		logs={activity}
	>
		<Timeline.Root label="Commits" line="solid" spacing="bs" textSize="text-sm">
			<Timeline.Item
				title="Rebuild the rail column"
				date="2026-11-18 14:40"
				datetime="2026-11-18T14:40:00Z"
				tone="success"
				current
				marker={ordinalBadge}
			>
				<Timeline.Content surface="outlined" shape="modern" pad="pad-md" gap="gap-sm">
					<div class="row wrap ycenter gap-sm">
						<span class="row ycenter gap-xs font-mono text-xs text-muted">
							<Icon icon={luGitCommitHorizontal} size={13} />
							a41f9c2
						</span>
						<span class="text-sm text-secondary">Dana Whitfield</span>
						<span class="push-left tt-u text-xs weight-500 text-success">merged</span>
					</div>
					<Timeline.Description
						text="Beads are sized from the h-* ladder, so dense mode only swaps the rung."
					/>
					<div class="row wrap ycenter gap-sm">
						<Button.Root variant="outline" size="h-sm" onclick={() => note('Opened a41f9c2')}>
							Diff
						</Button.Root>
						<Button.Root variant="ghost" size="h-sm" onclick={() => note('Copied a41f9c2')}>
							Copy hash
						</Button.Root>
					</div>
				</Timeline.Content>
			</Timeline.Item>

			<Timeline.Item
				date="2026-11-17 21:05"
				datetime="2026-11-17T21:05:00Z"
				tone="warning"
				marker={ordinalBadge}
			>
				<Timeline.Content surface="paneled" shape="curved" pad="pad-lg" gap="gap-sm">
					<Timeline.Date text="2026-11-17 21:05" datetime="2026-11-17T21:05:00Z" caps mono />
					<Timeline.Title level={4} text="Gate rejected an invented token" weight="weight-600" />
					<Timeline.Description text="Every class token now resolves in the registry before the lane reports." />
					<div class="row wrap ycenter gap-sm">
						<span class="row ycenter gap-xs text-xs text-warning">
							<Icon icon={luTriangleAlert} size={13} />
							registry.json is the only authority
						</span>
						<Button.Root variant="ghost" size="h-sm" onclick={() => note('Opened 7c1b8e0')}>
							Inspect
						</Button.Root>
					</div>
				</Timeline.Content>
			</Timeline.Item>

			<Timeline.Item
				title="Docs lane folded"
				date="2026-11-16 10:12"
				datetime="2026-11-16T10:12:00Z"
				tone="info"
				marker={ordinalBadge}
			>
				<Timeline.Content surface="elevated" pad="pad-md" gap="gap-sm">
					<Timeline.Description lead text="api.md, demos.md and comments.md ship with every part." />
					<div class="row wrap ycenter gap-sm">
						<span class="row ycenter gap-xs text-xs text-secondary">
							<Icon icon={luRocket} size={13} />
							wave seven
						</span>
						<Button.Root variant="secondary" size="h-sm" onclick={() => note('Opened 12f4d70')}>
							Changes
						</Button.Root>
					</div>
				</Timeline.Content>
			</Timeline.Item>
		</Timeline.Root>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
