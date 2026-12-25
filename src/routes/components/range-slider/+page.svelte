<script lang="ts">
	import {
		RangeSlider,
		RANGE_CHANNEL_SIZES,
		RANGE_THUMB_SIZES
	} from '@fractaldesign/fractalsvelte-ui/range-slider';
	import { TONES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import type { ControlShape } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/range-slider/api.md?raw';
	import comments from '../../../lib/components/range-slider/comments.md?raw';
	import demos from '../../../lib/components/range-slider/demos.md?raw';

	const SHAPES: ControlShape[] = ['rect', 'mincurved', 'modern', 'curved', 'round'];

	let priceLow = $state(120);
	let priceHigh = $state(380);
	let clampLow = $state(20);
	let clampHigh = $state(60);
	let gapLow = $state(30);
	let gapHigh = $state(55);
	let crossLow = $state(35);
	let crossHigh = $state(65);
	let vertLow = $state(25);
	let vertHigh = $state(70);
	let scaleLow = $state(20);
	let scaleHigh = $state(80);
	let trimLow = $state(35);
	let trimHigh = $state(75);
	let composedLow = $state(28);
	let composedHigh = $state(72);
	let liveLow = $state(40);
	let liveHigh = $state(85);
	let commits: string[] = $state([]);

	function logRange(range: { low: number; high: number }): void {
		commits = [`committed ${range.low} – ${range.high}`, ...commits].slice(0, 6);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Range Slider</h1>
	<p class="page-desc text-secondary">
		Dual-thumb range control with a selected span, kept-order or crossing thumbs, and an optional tick
		scale.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="price-range"
		demos={demos}
		title="Two Thumbs, One Span"
		description="bind:low and bind:high drive the fill through the --from and --value channels."
		align="top"
	>
		<div class="box gap-md wfull width-lg">
			<div class="row xbetween ycenter text-sm">
				<span class="text-primary weight-500">Price</span>
				<span class="font-mono text-xs tabular-nums text-secondary">
					${priceLow} – ${priceHigh}
				</span>
			</div>
			<RangeSlider.Root
				bind:low={priceLow}
				bind:high={priceHigh}
				min={0}
				max={500}
				step={5}
				label="Price range"
				tone="success"
			/>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="ordering"
		demos={demos}
		title="Kept Order, Gap &amp; Crossing"
		description="Default thumbs refuse to swap, gap keeps them apart, and allowCross lets them pass."
		align="top"
	>
		<div class="box gap-lg wfull width-lg">
			<div class="box gap-sm">
				<span class="text-xs font-mono text-secondary">default — {clampLow} to {clampHigh}</span>
				<RangeSlider.Root
					bind:low={clampLow}
					bind:high={clampHigh}
					label="Default pair"
					size="h-sm"
				/>
			</div>
			<div class="box gap-sm">
				<span class="text-xs font-mono text-secondary">gap={12} — {gapLow} to {gapHigh}</span>
				<RangeSlider.Root bind:low={gapLow} bind:high={gapHigh} gap={12} label="Gapped pair" />
			</div>
			<div class="box gap-sm">
				<span class="text-xs font-mono text-secondary">
					allowCross — {crossLow} to {crossHigh}
				</span>
				<RangeSlider.Root
					bind:low={crossLow}
					bind:high={crossHigh}
					allowCross
					tone="info"
					label="Crossing pair"
				/>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="vertical"
		demos={demos}
		title="Vertical Channels"
		description="orientation=&quot;vertical&quot; flips the axis, the cursor, and the fill direction."
		align="top"
	>
		<div class="row wrap ytop gap-xl">
			<div class="box ybetween gap-sm">
				<span class="font-mono text-xs tabular-nums text-primary">{vertHigh}</span>
				<RangeSlider.Root
					bind:low={vertLow}
					bind:high={vertHigh}
					orientation="vertical"
					size="h-bs"
					channel="h-sm"
					tone="warning"
					label="Send level"
				/>
				<span class="font-mono text-xs tabular-nums text-primary">{vertLow}</span>
			</div>
			<div class="box ybetween gap-sm">
				<span class="text-xs text-secondary">25 – 70</span>
				<RangeSlider.Root
					low={15}
					high={88}
					orientation="vertical"
					size="h-lg"
					shape="round"
					label="Threshold"
				/>
				<span class="text-xs text-secondary">15 – 88</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones-and-sizes"
		demos={demos}
		title="Tones, Sizes &amp; Shapes"
		description="The five tones on the selected span, then the thumb, channel, and shape ladders."
		align="top"
	>
		<div class="box gap-lg wfull width-lg">
			<div class="box gap-md">
				{#each TONES as tone (tone)}
					<div class="row ycenter gap-md">
						<span class="text-xs font-mono text-secondary width-sm">{tone}</span>
						<RangeSlider.Root low={22} high={74} {tone} label={`Tone ${tone}`} class="grow" />
					</div>
				{/each}
			</div>
			<div class="box gap-md">
				{#each RANGE_THUMB_SIZES as cap, index (cap)}
					<div class="row ycenter gap-md">
						<span class="text-xs font-mono text-secondary width-sm">{cap}</span>
						<RangeSlider.Root
							low={14 + index * 6}
							high={62 + index * 6}
							size={cap}
							label={`Cap ${cap}`}
							class="grow"
						/>
					</div>
				{/each}
			</div>
			<div class="box gap-md">
				{#each RANGE_CHANNEL_SIZES as channel, index (channel)}
					<div class="row ycenter gap-md">
						<span class="text-xs font-mono text-secondary width-sm">{channel}</span>
						<RangeSlider.Root
							low={30}
							high={70}
							{channel}
							size="h-sm"
							label={`Channel ${channel}`}
							class="grow"
						/>
					</div>
				{/each}
			</div>
			<div class="box gap-md">
				{#each SHAPES as shape (shape)}
					<div class="row ycenter gap-md">
						<span class="text-xs font-mono text-secondary width-sm">{shape}</span>
						<RangeSlider.Root low={26} high={68} {shape} label={`Shape ${shape}`} class="grow" />
					</div>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="scale-divisions"
		demos={demos}
		title="Tick Scale"
		description="divisions renders the scale for you; showValue and format label the bounds."
		align="top"
	>
		<div class="box gap-lg wfull width-lg">
			<RangeSlider.Root
				bind:low={scaleLow}
				bind:high={scaleHigh}
				min={0}
				max={100}
				step={5}
				divisions={5}
				label="Coverage"
			/>
			<div class="box gap-sm">
				<span class="text-xs text-secondary">
					Hand-composed scale with formatted divisions — {trimLow} to {trimHigh} dB
				</span>
				<RangeSlider.Root
					bind:low={trimLow}
					bind:high={trimHigh}
					min={-24}
					max={6}
					step={0.5}
					orientation="horizontal"
					tone="danger"
					label="Trim"
				>
					<RangeSlider.Track>
						<RangeSlider.Fill />
						<RangeSlider.Thumb index={0} marks={2} />
						<RangeSlider.Thumb index={1} marks={2} />
					</RangeSlider.Track>
					<RangeSlider.Scale divisions={7} showValue format={(value) => value.toFixed(1)} />
				</RangeSlider.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="composed-parts"
		demos={demos}
		title="Custom Thumb Content"
		description="Every part spelled out, with the live value rendered inside each thumb."
		align="top"
	>
		<div class="box gap-md wfull width-lg">
			<RangeSlider.Root
				bind:low={composedLow}
				bind:high={composedHigh}
				min={0}
				max={100}
				size="h-lg"
				channel="h-md"
				shape="round"
				tone="info"
				label="Selection window"
			>
				<RangeSlider.Track>
					<RangeSlider.Fill>
						<span class="cover row xcenter ycenter text-xs font-mono tabular-nums text-inverse">
							{composedHigh - composedLow} wide
						</span>
					</RangeSlider.Fill>
					<RangeSlider.Thumb index={0} label="Window start">
						{#snippet children({ value })}
							<span class="cover row xcenter ycenter text-xs font-mono tabular-nums">
								{value}
							</span>
						{/snippet}
					</RangeSlider.Thumb>
					<RangeSlider.Thumb index={1} label="Window end">
						{#snippet children({ value })}
							<span class="cover row xcenter ycenter text-xs font-mono tabular-nums">
								{value}
							</span>
						{/snippet}
					</RangeSlider.Thumb>
				</RangeSlider.Track>
			</RangeSlider.Root>
			<span class="text-xs text-muted">
				Fill children sit inside the selected span, so they ride --from and --value for free.
			</span>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled-and-commits"
		demos={demos}
		title="Disabled &amp; Commit Events"
		description="Drag or arrow-key the live pair: every finished gesture is logged below the stage."
		align="top"
		logs={commits}
	>
		<div class="box gap-lg wfull width-lg">
			<div class="box gap-sm">
				<span class="text-xs text-secondary">Enabled — {liveLow} to {liveHigh}</span>
				<RangeSlider.Root
					bind:low={liveLow}
					bind:high={liveHigh}
					label="Live range"
					onRangeCommit={logRange}
				/>
			</div>
			<div class="box gap-sm">
				<span class="text-xs text-muted">Disabled — 10 to 90</span>
				<RangeSlider.Root low={10} high={90} label="Locked range" disabled />
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
