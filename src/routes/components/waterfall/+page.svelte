<script lang="ts">
	import { Waterfall } from '@fractaldesign/fractalsvelte-ui/waterfall';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/waterfall/api.md?raw';
	import comments from '../../../lib/components/waterfall/comments.md?raw';
	import demos from '../../../lib/components/waterfall/demos.md?raw';
	import type { WaterfallLevelData } from '@fractaldesign/fractalsvelte-ui/waterfall';

	const mkLadder = (base: number, step: number, dir: 1 | -1): WaterfallLevelData[] =>
		Array.from({ length: 8 }, (_, i) => ({
			price: base + dir * i * step,
			size: Math.round(18 + Math.abs(Math.sin(i * 1.7 + base)) * (62 - i * 5))
		}));

	const BIDS = mkLadder(64210, 8, -1);
	const ASKS = mkLadder(64232, 8, 1);
	const SINGLE = mkLadder(118.4, 0.05, -1);
	const LIVE_BIDS = mkLadder(2480, 3, -1);
	const LIVE_ASKS = mkLadder(2489, 3, 1);
	const MANUAL = mkLadder(3120, 10, 1);
</script>

<header class="page-header">
	<h1 class="page-title">Waterfall</h1>
	<p class="page-desc text-secondary">
		Order-book depth ladder: price levels with `track`/`fill` volume bars on a shared axis.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="book"
		demos={demos}
		title="Depth Book"
		description="Bid and ask ladders sized against one shared volume axis."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<Waterfall.Root bids={BIDS} asks={ASKS} barHeight="h-sm" reveal />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="single"
		demos={demos}
		title="One-Sided Ladder"
		description="A single ladder via side with custom price precision."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Waterfall.Root bids={SINGLE} side="buy" decimals={3} barHeight="h-xs" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="live"
		demos={demos}
		title="Live Ticks"
		description="Shimmering fills with staggered reveal row entrances."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<Waterfall.Root bids={LIVE_BIDS} asks={LIVE_ASKS} animate reveal barHeight="h-md" shape="modern" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="manual"
		demos={demos}
		title="Manual Composition"
		description="A custom body built from Waterfall.Header and manual Waterfall.Level rows."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<Waterfall.Root maxVolume={70}>
				<Waterfall.Header priceLabel="Strike" sizeLabel="Open interest" />
				<div class="box gap-xs wfull min0">
					{#each MANUAL as level, i (i)}
						<Waterfall.Level
							price={level.price}
							size={level.size}
							side={i % 2 === 0 ? 'buy' : 'sell'}
							index={i}
						/>
					{/each}
				</div>
			</Waterfall.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
