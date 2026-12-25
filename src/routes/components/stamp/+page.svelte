<script lang="ts">
	import { luCalendar, luCheck, luClock, luSparkles, luTriangleAlert } from '@fractaldesign/icons/lucide';
	import { Icon } from '@fractaldesign/fractalsvelte-ui/icon';
	import { Stamp, type StampRatio, type StampVariant } from '@fractaldesign/fractalsvelte-ui/stamp';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/stamp/api.md?raw';
	import comments from '../../../lib/components/stamp/comments.md?raw';
	import demos from '../../../lib/components/stamp/demos.md?raw';

	const TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
	const RATIOS: readonly StampRatio[] = ['1-1', '4-3', '16-9'];
	const VARIANTS: readonly StampVariant[] = ['solid', 'soft', 'plain'];
</script>

<header class="page-header">
	<h1 class="page-title">Stamp</h1>
	<p class="page-desc text-secondary">A status or date tile that flows inline or pins to a corner of its host box.</p>
</header>

<article class="page-content">
	<PreviewStage demo="inline-status" demos={demos} title="Inline status" description="Icon and dot stamps in the five tones, flowing with text." align="top">
		<div class="box gap-lg wfull">
			<div class="row wrap ycenter gap-md">
				{#each TONES as tone (tone)}
					<Stamp.Root {tone} size="h-lg" shape="curved">
						{#snippet icon()}
							<Icon.Root icon={tone === 'danger' ? luTriangleAlert : luCheck} size="h-sm" />
						{/snippet}
					</Stamp.Root>
				{/each}
			</div>
			<div class="row wrap ycenter gap-md">
				{#each TONES as tone (tone)}
					<Stamp.Root {tone} variant="soft" size="h-bs" shape="round" dot>
						{tone}
					</Stamp.Root>
				{/each}
			</div>
			<p class="text-secondary">
				Midwave review
				<Stamp.Root tone="warning" size="h-sm" dot>
					{#snippet children()}
						<span>due soon</span>
					{/snippet}
				</Stamp.Root>
				sits inside a paragraph without breaking the line box.
			</p>
		</div>
	</PreviewStage>

	<PreviewStage demo="pills" demos={demos} title="Date pills" description="Short labels become pills; a bare tile stays square." align="top">
		<div class="box gap-md wfull">
			<div class="row wrap ycenter gap-md">
				<Stamp.Root tone="info" size="h-bs" text="3 days ago" />
				<Stamp.Root tone="neutral" size="h-bs" shape="modern" text="v2.4.1" />
				<Stamp.Root tone="success" size="h-bs" shape="round" textSize="text-xs" text="shipped" />
				<Stamp.Root tone="danger" size="h-bs" shape="rect" text="expired" />
			</div>
			<div class="row wrap ycenter gap-md">
				<Stamp.Root tone="neutral" size="h-2xl" shape="curved">
					{#snippet icon()}
						<Icon.Root icon={luCalendar} size="h-lg" />
					{/snippet}
				</Stamp.Root>
				<Stamp.Root tone="info" size="h-3xl" shape="modern">
					{#snippet icon()}
						<Icon.Root icon={luClock} size="h-xl" />
					{/snippet}
				</Stamp.Root>
				<Stamp.Root tone="success" size="h-2xl" shape="round" square={false} text="12" />
			</div>
		</div>
	</PreviewStage>

	<PreviewStage demo="variants" demos={demos} title="Variants" description="solid, soft and plain over the same tone ladder." align="top">
		<div class="box gap-lg wfull">
			{#each VARIANTS as variant (variant)}
				<div class="box gap-sm min0">
					<span class="text-xs tt-u ls-wide-bs text-muted">{variant}</span>
					<div class="row wrap ycenter gap-sm">
						{#each TONES as tone (tone)}
							<Stamp.Root {tone} {variant} size="h-bs" text={tone} />
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="pinned" demos={demos} title="Pinned corners" description="Stamps pinned to the corners of a positioned Stamp.Frame." align="top">
		<div class="row wrap gap-lg">
			{#each RATIOS as ratio (ratio)}
				<Stamp.Frame {ratio} surface="panel" class="measure-sm">
					<span class="box pad-md gap-xs">
						<Icon.Root icon={luSparkles} size="h-md" tone="info" />
						<span class="text-sm text-secondary">Host box</span>
					</span>
					<Stamp.Root tone="danger" size="h-sm" shape="mincurved" position="top-start" text="new" />
					<Stamp.Root tone="success" size="h-sm" shape="mincurved" position="top-end" dot>
						live
					</Stamp.Root>
					<Stamp.Root tone="neutral" size="h-sm" shape="round" position="bottom-start">
						{#snippet icon()}
							<Icon.Root icon={luClock} size="h-xs" />
						{/snippet}
					</Stamp.Root>
					<Stamp.Root tone="info" size="h-sm" shape="mincurved" position="bottom-end" text="2:14" />
				</Stamp.Frame>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
