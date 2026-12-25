<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import {
		SKELETON_FILLS,
		SKELETON_MOTIONS,
		Skeleton
	} from '@fractaldesign/fractalsvelte-ui/skeleton';
	import { SHAPES, type Size, type Width } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/skeleton/api.md?raw';
	import comments from '../../../lib/components/skeleton/comments.md?raw';
	import demos from '../../../lib/components/skeleton/demos.md?raw';

	interface TextSample {
		caption: string;
		lines: number;
		size: Size;
		lastWidth: Width;
	}

	const TEXT_SAMPLES: TextSample[] = [
		{ caption: 'title · lines 1 · h-lg', lines: 1, size: 'h-lg', lastWidth: 'width-md' },
		{ caption: 'paragraph · lines 4 · h-sm', lines: 4, size: 'h-sm', lastWidth: 'width-sm' },
		{ caption: 'caption · lines 2 · h-xs', lines: 2, size: 'h-xs', lastWidth: 'width-xs' }
	];

	const SAMPLE_SIZES: readonly Size[] = ['h-xs', 'h-sm', 'h-md', 'h-bs', 'h-lg'];
	const LIST_ROWS = [0, 1, 2, 3] as const;
	const METRIC_COUNTS = [0, 1, 2] as const;

	let loading = $state(true);
	let timer: ReturnType<typeof setTimeout> | undefined;

	function refetch() {
		loading = true;
		if (timer) clearTimeout(timer);
		timer = setTimeout(() => {
			loading = false;
		}, 1400);
	}

	$effect(() => () => {
		if (timer) clearTimeout(timer);
	});
</script>

<header class="page-header">
	<h1 class="page-title">Skeleton</h1>
	<p class="page-desc text-secondary">
		Placeholder surfaces that hold layout while data loads, built from Fractalstyler tones and
		height rungs so they degrade to static blocks instead of breaking.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="text-lines"
		demos={demos}
		title="Text Lines"
		description="Heading, paragraph and caption blocks with a shorter ragged last line."
		align="top"
	>
		<div class="box gap-xl wfull width-sm">
			{#each TEXT_SAMPLES as sample (sample.caption)}
				<div class="box gap-sm wfull min0">
					<span class="text-xs font-mono text-secondary">{sample.caption}</span>
					<Skeleton.Root label="Loading text sample">
						<Skeleton.Text
							lines={sample.lines}
							size={sample.size}
							lastWidth={sample.lastWidth}
						/>
					</Skeleton.Root>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="shapes"
		demos={demos}
		title="Shapes"
		description="Corner presets across the height rungs, from a flat rule to a pill."
		align="top"
	>
		<div class="box gap-lg wfull min0">
			<div class="row wrap ytop gap-lg wfull min0">
				{#each SHAPES as shape (shape)}
					<div class="box gap-sm xcenter min0">
						<Skeleton.Root label="Loading corner sample" width="width-xs">
							<Skeleton.Block {shape} size="h-bs" />
						</Skeleton.Root>
						<span class="text-xs font-mono text-secondary">{shape}</span>
					</div>
				{/each}
			</div>

			<div class="row wrap ybot gap-lg wfull min0">
				{#each SAMPLE_SIZES as size (size)}
					<div class="box gap-sm xcenter min0">
						<Skeleton.Root label="Loading height sample" width="width-xs">
							<Skeleton.Block {size} shape="modern" />
						</Skeleton.Root>
						<span class="text-xs font-mono text-secondary">{size}</span>
					</div>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="fills-motion"
		demos={demos}
		title="Fills & Motion"
		description="The four background tones under each motion setting; shimmer renders as a static block today."
		align="top"
	>
		<div class="box gap-lg wfull width-md min0">
			<div class="row gap-md wfull min0">
				{#each SKELETON_FILLS as fill (fill)}
					<span class="text-xs font-mono text-secondary grow ta-l">{fill}</span>
				{/each}
			</div>

			{#each SKELETON_MOTIONS as motion (motion)}
				<div class="box gap-xs wfull min0">
					<span class="text-xs font-mono text-secondary">motion · {motion}</span>
					<Skeleton.Root
						orientation="horizontal"
						gap="gap-md"
						{motion}
						label="Loading tone sample"
					>
						{#each SKELETON_FILLS as fill (fill)}
							<Skeleton.Block {fill} size="h-bs" grow />
						{/each}
					</Skeleton.Root>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="composed"
		demos={demos}
		title="Composed"
		description="Profile card, inbox rows and a toolbar assembled from the same five parts."
		align="top"
	>
		<div class="row wrap ytop gap-xl wfull">
			<div class="elevated modern box gap-md pad-lg wfull width-sm">
				<Skeleton.Root orientation="horizontal" gap="gap-md" label="Loading profile">
					<Skeleton.Avatar size="h-xl" />
					<div class="box gap-xs grow min0">
						<Skeleton.Block size="h-sm" width="width-sm" />
						<Skeleton.Block size="h-xs" />
					</div>
				</Skeleton.Root>

				<Skeleton.Root label="Loading biography">
					<Skeleton.Text lines={3} />
				</Skeleton.Root>

				<Skeleton.Root orientation="horizontal" gap="gap-sm" label="Loading actions">
					<Skeleton.Button width="width-xs" />
					<Skeleton.Button width="width-xs" caption={false} icon />
				</Skeleton.Root>
			</div>

			<div class="box gap-lg wfull min0">
				<div class="elevated modern box gap-sm pad-lg wfull width-sm">
					<Skeleton.Root gap="gap-sm" label="Loading inbox">
						{#each LIST_ROWS as row (row)}
							<div class="row ycenter gap-md wfull min0">
								<Skeleton.Avatar size="h-bs" shape="modern" />
								<div class="box gap-xs grow min0">
									<Skeleton.Block size="h-xs" width="width-sm" />
									<Skeleton.Block size="h-xs" />
								</div>
								<Skeleton.Block size="h-xs" width="width-xs" />
							</div>
						{/each}
					</Skeleton.Root>
				</div>

				<div class="elevated modern row ycenter gap-md pad-md wfull width-sm">
					<Skeleton.Avatar size="h-sm" />
					<Skeleton.Root
						orientation="horizontal"
						gap="gap-sm"
						label="Loading toolbar"
						width="width-full"
					>
						<Skeleton.Button icon caption={false} width="width-xs" />
						<Skeleton.Button caption width="width-xs" grow />
					</Skeleton.Root>
				</div>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="toggle"
		demos={demos}
		title="Loading Swap"
		description="The same layout rendered as placeholders and as settled content."
		align="top"
	>
		{#snippet controls()}
			<Button.Root size="h-bs" variant="outline" onclick={() => (loading = !loading)}>
				{loading ? 'Reveal content' : 'Show placeholders'}
			</Button.Root>
			<Button.Root size="h-bs" variant="ghost" onclick={refetch}>Refetch</Button.Root>
			<span class="text-xs font-mono text-secondary">loading · {loading}</span>
		{/snippet}

		<Skeleton.Root
			{loading}
			gap="gap-md"
			width="width-md"
			label="Loading deployment summary"
		>
			{#snippet content()}
				<div class="elevated modern box gap-md pad-lg wfull">
					<div class="row ycenter xbetween wfull min0">
						<h3 class="card-title text-primary">Deployment summary</h3>
						<span class="text-xs font-mono text-success">live</span>
					</div>
					<p class="text-sm text-secondary">
						Nine regions served the release in 41 seconds with no rollback events.
					</p>
					<div class="row wrap gap-xl wfull">
						<div class="box gap-xs min0">
							<span class="text-xs text-muted">Requests</span>
							<span class="text-lg weight-500 text-primary tabular-nums">1,204,880</span>
						</div>
						<div class="box gap-xs min0">
							<span class="text-xs text-muted">p95 latency</span>
							<span class="text-lg weight-500 text-primary tabular-nums">212 ms</span>
						</div>
						<div class="box gap-xs min0">
							<span class="text-xs text-muted">Errors</span>
							<span class="text-lg weight-500 text-primary tabular-nums">0.02%</span>
						</div>
					</div>
				</div>
			{/snippet}

			<Skeleton.Block size="h-lg" width="width-sm" />
			<Skeleton.Text lines={2} />

			<div class="row wrap gap-xl wfull min0">
				{#each METRIC_COUNTS as metric (metric)}
					<div class="box gap-xs min0">
						<Skeleton.Block size="h-xs" width="width-xs" motion="none" />
						<Skeleton.Block size="h-lg" width="width-xs" />
					</div>
				{/each}
			</div>
		</Skeleton.Root>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
