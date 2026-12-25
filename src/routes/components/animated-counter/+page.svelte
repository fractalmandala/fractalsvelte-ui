<script lang="ts">
	import { AnimatedCounter } from '@fractaldesign/fractalsvelte-ui/animated-counter';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/animated-counter/api.md?raw';
	import comments from '../../../lib/components/animated-counter/comments.md?raw';
	import demos from '../../../lib/components/animated-counter/demos.md?raw';

	let live = $state(12480);

	function reroll() {
		live = Math.round(4000 + Math.random() * 26000);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Animated Counter</h1>
	<p class="page-desc text-secondary">
		A number that tweens to a target on a requestAnimationFrame loop, with formatting and trend.
	</p>
</header>

<article class="page-content">
	<PreviewStage demo="basic" demos={demos} title="Count up" description="Tweens from zero to the value on mount." align="top">
		<div class="row wrap gap-lg wfull ycenter">
			<AnimatedCounter.Root value={12480} format="grouped" duration={900} />
			<AnimatedCounter.Root value={3.14159} decimals={3} format="plain" duration={1100} />
		</div>
	</PreviewStage>

	<PreviewStage demo="formats" demos={demos} title="Number formats" description="Grouped, percent, currency and compact." align="top">
		<div class="row wrap gap-xl wfull ycenter">
			<AnimatedCounter.Root label="Grouped" value={2048000} format="grouped" />
			<AnimatedCounter.Root label="Percent" value={0.8623} format="percent" decimals={1} />
			<AnimatedCounter.Root label="Currency" value={1299.5} format="currency" decimals={2} />
			<AnimatedCounter.Root label="Compact" value={8420000} format="compact" />
		</div>
	</PreviewStage>

	<PreviewStage demo="trend" demos={demos} title="Trend chip" description="Signed delta and direction next to the value." align="top">
		<div class="row wrap gap-xl wfull ycenter">
			<AnimatedCounter.Root from={9200} value={12480} label="Active users">
				<AnimatedCounter.Value perChar />
				<AnimatedCounter.Trend />
			</AnimatedCounter.Root>
			<AnimatedCounter.Root from={640} value={412} label="Latency (lower is better)" direction="down" format="plain" suffix="ms">
				<AnimatedCounter.Value />
				<AnimatedCounter.Trend />
			</AnimatedCounter.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="digits" demos={demos} title="Per-character reveal" description="Each glyph staggers in via reveal." align="top">
		<div class="row wrap gap-lg wfull ycenter">
			<AnimatedCounter.Root value={97.4} decimals={1} enter="reveal" stagger={60}>
				<AnimatedCounter.Value perChar textSize="text-3xl" />
			</AnimatedCounter.Root>
			<AnimatedCounter.Root value={5150} enter="plain">
				<AnimatedCounter.Value perChar textSize="text-2xl" />
			</AnimatedCounter.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="live" demos={demos} title="Re-tween on change" description="Every target change tweens from the painted frame." align="top">
		<div class="box gap-md wfull measure-md">
			<button type="button" class="pad-sm bg-panel border-subtle mincurved pointer text-sm weight-500" onclick={reroll}>
				Regenerate
			</button>
			<AnimatedCounter.Root value={live} format="grouped" duration={800} align="start">
				<AnimatedCounter.Value />
				<AnimatedCounter.Trend />
			</AnimatedCounter.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="enter" demos={demos} title="Count on enter" description="Holds at the baseline until scrolled into view." align="top">
		<div class="row wrap gap-xl wfull ycenter">
			<AnimatedCounter.Root value={250000} format="compact" countOnEnter threshold={0.4} label="Miles driven" />
			<AnimatedCounter.Root value={4.9} decimals={1} format="plain" countOnEnter suffix=" / 5" label="Rating" />
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
