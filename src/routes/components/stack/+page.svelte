<script lang="ts">
	import { Stack } from '@fractaldesign/fractalsvelte-ui/stack';
	import type { StackJustify } from '@fractaldesign/fractalsvelte-ui/stack';
	import type { Align } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/stack/api.md?raw';
	import comments from '../../../lib/components/stack/comments.md?raw';
	import demos from '../../../lib/components/stack/demos.md?raw';

	const ALIGNS: readonly Align[] = ['start', 'center', 'end'];
	const JUSTIFIES: readonly StackJustify[] = ['start', 'center', 'end', 'between', 'around'];
</script>

<header class="page-header">
	<h1 class="page-title">Stack</h1>
	<p class="page-desc text-secondary">Linear layout container with direction, gap, alignment and wrap.</p>
</header>

<article class="page-content">
	<PreviewStage demo="directions" demos={demos} title="Directions" description="The same three blocks stacked horizontally and vertically." align="top">
		<div class="box gap-lg wfull">
			<Stack.Root orientation="horizontal" gap="gap-sm">
				<div class="elevated modern pad-md text-sm">One</div>
				<div class="elevated modern pad-md text-sm">Two</div>
				<div class="elevated modern pad-md text-sm">Three</div>
			</Stack.Root>
			<Stack.Root gap="gap-sm">
				<div class="elevated modern pad-md text-sm">One</div>
				<div class="elevated modern pad-md text-sm">Two</div>
				<div class="elevated modern pad-md text-sm">Three</div>
			</Stack.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="alignment" demos={demos} title="Alignment" description="Cross-axis align steps, then main-axis justify distribution." align="top">
		<div class="box gap-lg wfull">
			{#each ALIGNS as align (align)}
				<Stack.Root orientation="horizontal" {align} gap="gap-sm">
					<div class="elevated modern pad-md text-sm">A</div>
					<div class="elevated modern pad-md text-sm wfull">A much wider block</div>
					<div class="elevated modern pad-md text-sm">A</div>
				</Stack.Root>
			{/each}
			{#each JUSTIFIES as justify (justify)}
				<Stack.Root orientation="horizontal" {justify} gap="gap-sm" pad="pad-sm">
					<div class="elevated modern pad-md text-sm">{justify}</div>
					<div class="elevated modern pad-md text-sm">{justify}</div>
				</Stack.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="wrapping" demos={demos} title="Wrapping" description="A wrapping horizontal row folding onto extra lines as space runs out." align="top">
		<Stack.Root orientation="horizontal" wrap gap="gap-sm">
			<div class="elevated modern pad-md text-sm">Alpha</div>
			<div class="elevated modern pad-md text-sm">Beta</div>
			<div class="elevated modern pad-md text-sm">Gamma</div>
			<div class="elevated modern pad-md text-sm">Delta</div>
			<div class="elevated modern pad-md text-sm">Epsilon</div>
			<div class="elevated modern pad-md text-sm">Zeta</div>
			<div class="elevated modern pad-md text-sm">Eta</div>
			<div class="elevated modern pad-md text-sm">Theta</div>
		</Stack.Root>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
