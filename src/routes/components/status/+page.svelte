<script lang="ts">
	import { TONES, type Tone, type Variant } from '@fractaldesign/fractalsvelte-ui/tokens';
	import { Status } from '@fractaldesign/fractalsvelte-ui/status';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/status/api.md?raw';
	import comments from '../../../lib/components/status/comments.md?raw';
	import demos from '../../../lib/components/status/demos.md?raw';

	const DOT_VARIANTS: Variant[] = ['primary', 'secondary', 'themed', 'info', 'success', 'warning', 'danger'];
	const LIVE_TONES: Tone[] = ['info', 'success', 'warning', 'danger'];
</script>

<header class="page-header">
	<h1 class="page-title">Status</h1>
	<p class="page-desc text-secondary">Tinted status pills with an integrated dot, plus the standalone dot indicator.</p>
</header>

<article class="page-content">
	<PreviewStage demo="tones" demos={demos} title="Tones" description="A pill per semantic tone, labelled with text." align="top">
		<div class="row wrap xcenter ycenter gap-sm">
			{#each TONES as tone (tone)}
				<Status.Root {tone} label={tone} />
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="lite" demos={demos} title="Lite" description="Outline-only pills without the tinted surface." align="top">
		<div class="row wrap xcenter ycenter gap-sm">
			{#each LIVE_TONES as tone (tone)}
				<Status.Root {tone} lite>{tone}</Status.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="animated" demos={demos} title="Animated" description="A live pill pulsing its dot next to a static one." align="top">
		<div class="row wrap xcenter ycenter gap-md">
			<Status.Root tone="success" animated live label="Online" />
			<Status.Root tone="success" label="Online" />
			<Status.Root tone="danger" animated live label="Syncing" />
		</div>
	</PreviewStage>

	<PreviewStage demo="dot" demos={demos} title="Dot" description="Standalone Status.Dot indicators across variants, each labelled for screen readers." align="top">
		<div class="row wrap xcenter ycenter gap-lg">
			{#each DOT_VARIANTS as variant (variant)}
				<div class="row ycenter gap-xs">
					<Status.Dot {variant} label={variant} />
					<span class="text-xs text-muted">{variant}</span>
				</div>
			{/each}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
