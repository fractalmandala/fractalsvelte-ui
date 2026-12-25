<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Meter } from '@fractaldesign/fractalsvelte-ui/meter';
	import { CONTROL_SHAPES, TONES, type Size } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/meter/api.md?raw';
	import comments from '../../../lib/components/meter/comments.md?raw';
	import demos from '../../../lib/components/meter/demos.md?raw';

	const DEMO_SIZES: readonly Size[] = ['h-xs', 'h-sm', 'h-md', 'h-bs'];

	let quota = $state(60);
</script>

<header class="page-header">
	<h1 class="page-title">Meter</h1>
	<p class="page-desc text-secondary">
		Scalar gauge representing a known value within bounded min and max thresholds.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="values"
		demos={demos}
		title="Values"
		description="Low, medium, and high scalar levels plus an interactive quota bar."
		align="top"
	>
		<div class="box gap-lg wfull width-md">
			<div class="box gap-sm">
				<div class="row xbetween ycenter text-sm">
					<span class="text-primary weight-500">Disk quota</span>
					<span class="font-mono text-xs tabular-nums text-secondary">{quota} / 100 GB</span>
				</div>
				<Meter.Root value={quota} aria-label="Interactive disk quota" />
				<div class="row wrap gap-sm">
					<Button.Root
						size="h-bs"
						variant="outline"
						onclick={() => (quota = Math.max(0, quota - 10))}
					>
						-10 GB
					</Button.Root>
					<Button.Root
						size="h-bs"
						variant="outline"
						onclick={() => (quota = Math.min(100, quota + 10))}
					>
						+10 GB
					</Button.Root>
				</div>
			</div>

			<div class="box gap-md">
				<div class="box gap-sm">
					<div class="row xbetween text-xs text-secondary font-mono">
						<span>CPU Load</span>
						<span>20%</span>
					</div>
					<Meter.Root value={20} tone="success" aria-label="Low CPU load" />
				</div>
				<div class="box gap-sm">
					<div class="row xbetween text-xs text-secondary font-mono">
						<span>Memory</span>
						<span>58%</span>
					</div>
					<Meter.Root value={58} tone="warning" aria-label="Medium memory usage" />
				</div>
				<div class="box gap-sm">
					<div class="row xbetween text-xs text-secondary font-mono">
						<span>Cache Pressure</span>
						<span>90%</span>
					</div>
					<Meter.Root value={90} tone="danger" aria-label="High cache pressure" />
				</div>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones"
		description="All five status tones: neutral, info, success, warning, and danger."
		align="top"
	>
		<div class="box gap-md wfull width-md">
			{#each TONES as tone (tone)}
				<div class="box gap-sm">
					<span class="text-xs font-mono text-secondary">{tone}</span>
					<Meter.Root value={65} {tone} aria-label={`${tone} meter`} />
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes-and-shapes"
		demos={demos}
		title="Sizes & Shapes"
		description="Bar height steps from h-xs to h-bs and all five corner shapes."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl wfull">
			<div class="box gap-md width-sm">
				<div class="text-xs text-muted tt-u weight-600">Heights</div>
				{#each DEMO_SIZES as size (size)}
					<div class="box gap-sm">
						<span class="text-xs font-mono text-secondary">{size}</span>
						<Meter.Root value={65} {size} aria-label={`${size} meter`} />
					</div>
				{/each}
			</div>

			<div class="box gap-md width-sm">
				<div class="text-xs text-muted tt-u weight-600">Shapes</div>
				{#each CONTROL_SHAPES as shape (shape)}
					<div class="box gap-sm">
						<span class="text-xs font-mono text-secondary">{shape}</span>
						<Meter.Root value={65} size="h-sm" {shape} aria-label={`${shape} meter`} />
					</div>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
