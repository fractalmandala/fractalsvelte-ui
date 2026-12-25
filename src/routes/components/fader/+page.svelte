<script lang="ts">
	import {
		Fader,
		FADER_CAP_PX,
		FADER_CAP_SIZES,
		FADER_CHANNEL_SIZES
	} from '@fractaldesign/fractalsvelte-ui/fader';
	import { TONES } from '@fractaldesign/fractalsvelte-ui/tokens';
	import type { ControlShape } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/fader/api.md?raw';
	import comments from '../../../lib/components/fader/comments.md?raw';
	import demos from '../../../lib/components/fader/demos.md?raw';

	const SHAPES: ControlShape[] = ['rect', 'mincurved', 'modern', 'curved', 'round'];
	const SHAPE_LABELS: Record<ControlShape, string> = {
		rect: 'Rect',
		mincurved: 'Mincurved',
		modern: 'Modern',
		curved: 'Curved',
		round: 'Round'
	};
	let gain = $state(72);
	let drive = $state(38);
	let pan = $state(56);
	let width = $state(64);
	let bias = $state(34);
	let shaped = $state(50);
	let toneValue = $state(66);
	let scaleValue = $state(45);
	let liveValue = $state(58);
	let lockedValue = $state(41);
	let commits: string[] = $state([]);

	function logCommit(next: number): void {
		commits = [`committed ${next}`, ...commits].slice(0, 6);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Fader</h1>
	<p class="page-desc text-secondary">
		Mixer-style fader with a draggable cap, grooved surface, bipolar fill, and an optional tick
		scale.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="vertical-default"
		demos={demos}
		title="Vertical Faders"
		description="Default vertical orientation with a bindable value and live readout above each cap."
		align="top"
	>
		<div class="row wrap ytop gap-xl">
			<div class="box ybetween gap-md">
				<span class="font-mono text-xs tabular-nums text-primary">{gain}</span>
				<Fader.Root bind:value={gain} min={0} max={100} label="Gain" size="h-lg" />
				<span class="text-xs text-secondary">Gain</span>
			</div>
			<div class="box ybetween gap-md">
				<span class="font-mono text-xs tabular-nums text-primary">{drive}</span>
				<Fader.Root
					bind:value={drive}
					min={0}
					max={100}
					label="Drive"
					size="h-md"
					channel="h-sm"
					tone="info"
				/>
				<span class="text-xs text-secondary">Drive</span>
			</div>
			<div class="box ybetween gap-md">
				<span class="font-mono text-xs tabular-nums text-primary">{pan}</span>
				<Fader.Root
					bind:value={pan}
					min={0}
					max={100}
					step={0.5}
					label="Pan"
					size="h-xl"
					shape="round"
					marks={0}
				/>
				<span class="text-xs text-secondary">Pan</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="horizontal"
		demos={demos}
		title="Horizontal Channel"
		description="orientation=&quot;horizontal&quot; flips the axis, the cursor, and the drag maths."
		align="top"
	>
		<div class="box gap-md wfull width-lg">
			<div class="row xbetween ycenter text-sm">
				<span class="text-primary weight-500">Width</span>
				<span class="font-mono text-xs tabular-nums text-secondary">{width}%</span>
			</div>
			<Fader.Root bind:value={width} orientation="horizontal" label="Width" tone="success" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="caps-and-channels"
		demos={demos}
		title="Cap Sizes &amp; Channel Thickness"
		description="Every registered cap step beside the three channel thickness steps."
		align="top"
	>
		<div class="box gap-lg wfull">
			<div class="row wrap ytop gap-xl">
				{#each FADER_CAP_SIZES as cap, index (cap)}
					<div class="box ybetween gap-sm">
						<span class="font-mono text-xs tabular-nums text-muted">{FADER_CAP_PX[cap]}</span>
						<Fader.Root value={30 + index * 14} size={cap} label={`Cap ${cap}`} />
						<span class="text-xs text-secondary">{cap}</span>
					</div>
				{/each}
			</div>
			<div class="box gap-md wfull width-lg">
				{#each FADER_CHANNEL_SIZES as channel, index (channel)}
					<div class="box gap-xs">
						<span class="text-xs font-mono text-secondary">channel {channel}</span>
						<Fader.Root
							value={38 + index * 22}
							orientation="horizontal"
							{channel}
							label={`Channel ${channel}`}
							size="h-md"
						/>
					</div>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="thumb-shapes"
		demos={demos}
		title="Cap Shapes"
		description="Shape presets are unlayered, so they win over the radius that .thumb ships with."
		align="top"
	>
		<div class="row wrap ycenter gap-xl wfull width-lg">
			{#each SHAPES as shape (shape)}
				<div class="box gap-sm xcenter">
					<Fader.Root
						bind:value={shaped}
						orientation="horizontal"
						{shape}
						size="h-md"
						label={`Shape ${shape}`}
						class="wfull grow"
					/>
					<span class="text-xs font-mono text-secondary">{SHAPE_LABELS[shape]}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones"
		description="All five status tones on the fill; the cap keeps its fixed light surface."
		align="top"
	>
		<div class="row wrap ytop gap-xl">
			{#each TONES as tone (tone)}
				<div class="box ybetween gap-sm">
					<Fader.Root value={62} {tone} label={`Tone ${tone}`} size="h-md" />
					<span class="text-xs font-mono text-secondary">{tone}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="scale-divisions"
		demos={demos}
		title="Bipolar Fill &amp; Tick Scale"
		description="A hand-composed fader: bipolar fill grows from the centre, Fader.Scale labels the divisions."
		align="top"
	>
		<div class="row wrap ytop gap-xl">
			<div class="box ybetween gap-sm">
				<span class="font-mono text-xs tabular-nums text-primary">{bias}</span>
				<Fader.Root bind:value={bias} min={0} max={100} label="Bias" size="h-bs">
					<Fader.Track>
						<Fader.Fill tone="warning" bipolar />
						<Fader.Thumb marks={2} />
					</Fader.Track>
					<Fader.Scale divisions={5} showValue format={(value) => (value - 50).toFixed(0)} />
				</Fader.Root>
				<span class="text-xs text-secondary">Bias</span>
			</div>
			<div class="box gap-md wfull width-md">
				<Fader.Root
					bind:value={scaleValue}
					min={-12}
					max={12}
					step={0.5}
					label="Db trim"
					orientation="horizontal"
					divisions={7}
					positioning="exact"
					tone="danger"
				/>
				<span class="text-xs text-secondary">
					Exact positioning, {scaleValue.toFixed(1)} dB — horizontal scale below the channel.
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled-and-commits"
		demos={demos}
		title="Disabled &amp; Commit Events"
		description="Drag or arrow-key the live fader: every gesture finish is logged below the stage."
		align="top"
		logs={commits}
	>
		<div class="row wrap ycenter gap-xl wfull">
			<div class="box gap-sm">
				<span class="text-xs text-secondary">Enabled</span>
				<Fader.Root
					bind:value={liveValue}
					orientation="horizontal"
					label="Live"
					class="wfull grow"
					onValueCommit={logCommit}
				/>
				<span class="font-mono text-xs tabular-nums text-muted">value {liveValue}</span>
			</div>
			<div class="box gap-sm">
				<span class="text-xs text-muted">Disabled</span>
				<Fader.Root value={lockedValue} orientation="horizontal" label="Locked" disabled class="wfull grow" />
				<span class="font-mono text-xs tabular-nums text-muted">value {lockedValue}</span>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
