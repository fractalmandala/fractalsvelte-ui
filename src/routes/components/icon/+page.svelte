<script lang="ts">
	import { luBell, luLoaderCircle, luRocket, luSearch, luShieldCheck, luStar } from '@fractaldesign/icons/lucide';
	import {
		ICON_SIZES,
		ICON_WEIGHTS,
		Icon,
		type IconScale,
		type IconWeight
	} from '@fractaldesign/fractalsvelte-ui/icon';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/icon/api.md?raw';
	import comments from '../../../lib/components/icon/comments.md?raw';
	import demos from '../../../lib/components/icon/demos.md?raw';

	const TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;

	let scale = $state<IconScale>('h-xl');
	let weight = $state<IconWeight>('regular');
</script>

<header class="page-header">
	<h1 class="page-title">Icon</h1>
	<p class="page-desc text-secondary">The token box, tone and stroke weight around a `@fractaldesign/icons` glyph.</p>
</header>

<article class="page-content">
	<PreviewStage demo="sizes" demos={demos} title="Sizes" description="The height ladder, plus inherit, which follows the surrounding text." align="top">
		<div class="box gap-lg wfull">
			<div class="row wrap ycenter gap-lg">
				{#each ICON_SIZES as step (step)}
					<span class="box ycenter gap-xs">
						<Icon.Root icon={luRocket} size={step} />
						<span class="text-xs text-muted">{step}</span>
					</span>
				{/each}
			</div>
			<p class="text-secondary">
				Inline at
				<Icon.Root icon={luStar} size="inherit" textSize="text-sm" />
				text-sm,
				<Icon.Root icon={luStar} size="inherit" textSize="text-lg" />
				text-lg and
				<Icon.Root icon={luStar} size="inherit" textSize="text-2xl" />
				text-2xl.
			</p>
		</div>
	</PreviewStage>

	<PreviewStage demo="tones" demos={demos} title="Tones" description="Semantic tones, against a glyph that inherits currentColor." align="top">
		<div class="box gap-lg wfull">
			<div class="row wrap ycenter gap-lg">
				{#each TONES as tone (tone)}
					<span class="box ycenter gap-xs">
						<Icon.Root icon={luShieldCheck} size="h-bs" {tone} />
						<span class="text-xs text-muted">{tone}</span>
					</span>
				{/each}
				<span class="box ycenter gap-xs">
					<Icon.Root icon={luShieldCheck} size="h-bs" />
					<span class="text-xs text-muted">currentColor</span>
				</span>
			</div>
			<p class="text-muted">
				An untinted glyph in a muted paragraph reads muted:
				<Icon.Root icon={luBell} size="inherit" textSize="text-md" />
				nothing to override.
			</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="weights"
		demos={demos}
		title="Weights"
		description="light, regular and bold patch the glyph stroke width; the fill packs stay untouched."
		align="top"
	>
		{#snippet controls()}
			<label class="row ycenter gap-sm text-sm">
				Size
				<select class="bg-input border-subtle modern px-sm py-sm text-sm lh12" bind:value={scale}>
					{#each ICON_SIZES.filter((step) => step !== 'inherit') as step (step)}
						<option value={step}>{step}</option>
					{/each}
				</select>
			</label>
			<label class="row ycenter gap-sm text-sm">
				Weight
				<select class="bg-input border-subtle modern px-sm py-sm text-sm lh12" bind:value={weight}>
					{#each ICON_WEIGHTS as option (option)}
						<option value={option}>{option}</option>
					{/each}
				</select>
			</label>
		{/snippet}
		<div class="row wrap ycenter gap-xl">
			<span class="box ycenter gap-xs">
				<Icon.Root icon={luSearch} size={scale} {weight} tone="info" />
				<span class="text-xs text-muted">stroke pack</span>
			</span>
			<span class="box ycenter gap-xs">
				<Icon.Root icon={luBell} size={scale} {weight} tone="success" />
				<span class="text-xs text-muted">same pack</span>
			</span>
			<span class="box ycenter gap-xs">
				<Icon.Root icon={luLoaderCircle} size={scale} {weight} motion="spin" tone="warning" label="Working" />
				<span class="text-xs text-muted">motion spin</span>
			</span>
		</div>
	</PreviewStage>

	<PreviewStage demo="in-text" demos={demos} title="In text" description="A labelled glyph is announced, a decorative one is skipped, and a wrapper class composes." align="top">
		<div class="box gap-md wfull">
			<p class="text-secondary">
				Notifications
				<Icon.Root icon={luBell} size="inherit" textSize="text-md" tone="danger" label="3 unread" />
				are read out, while a repeating affordance stays decorative:
				<Icon.Root icon={luStar} size="inherit" textSize="text-md" decorative />
				<Icon.Root icon={luStar} size="inherit" textSize="text-md" decorative />
				<Icon.Root icon={luStar} size="inherit" textSize="text-md" decorative />
			</p>
			<div class="row wrap ycenter gap-md">
				<Icon.Root icon={luRocket} size="h-lg" tone="info" class="elevated modern pad-xs" />
				<Icon.Root icon={luShieldCheck} size="h-lg" tone="success" class="lift pointer" />
				<Icon.Root icon={luSearch} size="h-lg" tone="neutral" class="glow round pad-xs" />
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
