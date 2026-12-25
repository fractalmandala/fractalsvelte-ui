<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Progress } from '@fractaldesign/fractalsvelte-ui/progress';
	import { CONTROL_SHAPES, TONES, type Size } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/progress/api.md?raw';
	import comments from '../../../lib/components/progress/comments.md?raw';
	import demos from '../../../lib/components/progress/demos.md?raw';

	const DEMO_SIZES: readonly Size[] = ['h-xs', 'h-sm', 'h-md', 'h-bs'];
	const SAMPLE_VALUES = [0, 40, 75, 100] as const;

	let liveValue = $state(45);
</script>

<header class="page-header">
	<h1 class="page-title">Progress</h1>
	<p class="page-desc text-secondary">
		Accessible progressbar indicating task completion percentage or indeterminate activity.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="values"
		demos={demos}
		title="Values"
		description="Completion levels from 0% to 100% plus an interactive bar."
		align="top"
	>
		<div class="box gap-lg wfull width-md">
			<div class="box gap-sm">
				<div class="row xbetween ycenter text-sm">
					<span class="text-primary weight-500">Upload progress</span>
					<span class="font-mono text-xs tabular-nums text-secondary">{liveValue}%</span>
				</div>
				<Progress.Root value={liveValue} aria-label="Interactive upload progress" />
				<div class="row wrap gap-sm">
					<Button.Root
						size="h-bs"
						variant="outline"
						onclick={() => (liveValue = Math.min(100, liveValue + 15))}
					>
						+15%
					</Button.Root>
					<Button.Root size="h-bs" variant="outline" onclick={() => (liveValue = 0)}>
						Reset
					</Button.Root>
				</div>
			</div>

			<div class="box gap-md">
				{#each SAMPLE_VALUES as v (v)}
					<div class="box gap-sm">
						<div class="row xbetween text-xs text-secondary font-mono tabular-nums">
							<span>{v}%</span>
							<span>{v === 100 ? 'Complete' : v === 0 ? 'Idle' : 'Running'}</span>
						</div>
						<Progress.Root value={v} aria-label={`Progress ${v}%`} />
					</div>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="indeterminate"
		demos={demos}
		title="Indeterminate"
		description="Passing value={null} puts the progressbar into indeterminate pulse state."
		align="top"
	>
		<div class="box gap-sm wfull width-md">
			<span class="text-xs text-secondary">Syncing workspace index…</span>
			<Progress.Root value={null} aria-label="Indeterminate sync" />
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
					<Progress.Root value={70} {tone} aria-label={`${tone} progress`} />
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes-and-shapes"
		demos={demos}
		title="Sizes & Shapes"
		description="Track heights from h-xs to h-bs and all five corner shapes."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl wfull">
			<div class="box gap-md width-sm">
				<div class="text-xs text-muted tt-u weight-600">Heights</div>
				{#each DEMO_SIZES as size (size)}
					<div class="box gap-sm">
						<span class="text-xs font-mono text-secondary">{size}</span>
						<Progress.Root value={65} {size} aria-label={`${size} progress`} />
					</div>
				{/each}
			</div>

			<div class="box gap-md width-sm">
				<div class="text-xs text-muted tt-u weight-600">Shapes</div>
				{#each CONTROL_SHAPES as shape (shape)}
					<div class="box gap-sm">
						<span class="text-xs font-mono text-secondary">{shape}</span>
						<Progress.Root value={65} size="h-sm" {shape} aria-label={`${shape} progress`} />
					</div>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
