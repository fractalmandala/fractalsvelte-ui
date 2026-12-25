<script lang="ts">
	import { Text } from '@fractaldesign/fractalsvelte-ui/text';
	import type { TextSize } from '@fractaldesign/fractalsvelte-ui/tokens';
	import type { TextTone, TextWeight } from '@fractaldesign/fractalsvelte-ui/text';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/text/api.md?raw';
	import comments from '../../../lib/components/text/comments.md?raw';
	import demos from '../../../lib/components/text/demos.md?raw';

	const TONES: readonly TextTone[] = [
		'default',
		'secondary',
		'muted',
		'themed',
		'info',
		'success',
		'warning',
		'danger'
	];
	const SIZES: readonly TextSize[] = [
		'text-xs',
		'text-sm',
		'text-md',
		'text-bs',
		'text-lg',
		'text-xl',
		'text-2xl',
		'text-3xl'
	];
	const WEIGHTS: readonly TextWeight[] = ['weight-300', 'weight-500', 'weight-700'];
	const SAMPLE = 'The rhythm section locks in before the filter opens.';
</script>

<header class="page-header">
	<h1 class="page-title">Text</h1>
	<p class="page-desc text-secondary">Inline typography run with tone, weight, mono and truncation.</p>
</header>

<article class="page-content">
	<PreviewStage demo="tones" demos={demos} title="Tones" description="Every semantic tone, including the accent ink." align="top">
		<div class="box gap-sm wfull">
			{#each TONES as tone (tone)}
				<div class="row wrap ycenter gap-md min0">
					<Text.Root {tone}>{tone} tone copy</Text.Root>
					<Text.Root tone="muted" textSize="text-xs" class="font-mono">tone="{tone}"</Text.Root>
				</div>
			{/each}
			<div class="row wrap ycenter gap-md min0 bt-sub pt-sm">
				<Text.Root textColor="text-warning">textColor override</Text.Root>
				<Text.Root textColor="text-inverse" class="bg-main px-sm">inverted ink</Text.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage demo="sizes" demos={demos} title="Sizes" description="The full font size scale on one sentence." align="top">
		<div class="box gap-sm wfull">
			{#each SIZES as textSize (textSize)}
				<div class="row wrap ybot gap-md min0">
					<Text.Root {textSize}>{SAMPLE}</Text.Root>
					<span class="text-xs text-muted font-mono shrink-0">{textSize}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="weights" demos={demos} title="Weights" description="Light, medium and bold against the inherited weight." align="top">
		<div class="box gap-sm wfull">
			{#each WEIGHTS as weight (weight)}
				<Text.Root {weight} textSize="text-lg">{SAMPLE}</Text.Root>
			{/each}
			<Text.Root textSize="text-lg">Inherited weight</Text.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="mono" demos={demos} title="Monospace" description="mono switch, beside a bare inline code element." align="top">
		<div class="box gap-md wfull">
			<Text.Root as="p">
				Plain copy with a <Text.Root mono>{SAMPLE}</Text.Root> monospace run inside it.
			</Text.Root>
			<Text.Root mono textSize="text-bs">let gain = 0.62; nothing here is styled by hand</Text.Root>
			<p class="text-bs text-secondary lh16">
				A bare <code class="font-mono text-sm">inline code</code> element sits on the same baseline.
			</p>
		</div>
	</PreviewStage>

	<PreviewStage demo="truncate" demos={demos} title="Truncate" description="One-line ellipsis inside a width-capped row." align="top">
		<div class="box gap-md wfull">
			<div class="width-sm">
				<Text.Root truncate weight="weight-600">{SAMPLE} {SAMPLE}</Text.Root>
			</div>
			<div class="width-md">
				<Text.Root truncate tone="secondary">{SAMPLE} {SAMPLE}</Text.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
