<script lang="ts">
	import { Blockquote } from '@fractaldesign/fractalsvelte-ui/blockquote';
	import type { BlockquoteAccent, BlockquoteBorder } from '@fractaldesign/fractalsvelte-ui/blockquote';
	import { Icon } from '@fractaldesign/icons';
	import { luQuote, luTextQuote } from '@fractaldesign/icons/lucide';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/blockquote/api.md?raw';
	import comments from '../../../lib/components/blockquote/comments.md?raw';
	import demos from '../../../lib/components/blockquote/demos.md?raw';

	const RULES: readonly BlockquoteBorder[] = [
		'border-strong',
		'border',
		'border-subtle',
		'border-dashed',
		'border-none'
	];
	const ACCENTS: readonly BlockquoteAccent[] = ['theme', 'theme-up', 'theme-down'];

	const QUOTE =
		'The computer can never play the same way twice, so it is a poor instrument to practise with.';
	const AUTHOR = 'Aphex Twin';
	const CITATION = 'interview, 1995';

	const LONG =
		'A drum machine is a metronome with opinions. It will keep the time whether or not the groove wants it, and that argument is where the feel comes from.';
</script>

{#snippet authorByline()}
	<div class="row wrap ycenter gap-xs">
		<span class="badge inline-flex row xcenter ycenter gap-xs px-sm text-xs weight-500 select-none">
			<Icon icon={luTextQuote} />
			bylined
		</span>
		<span class="weight-700 text-primary">{AUTHOR}</span>
		<span class="text-muted">via a tape loop</span>
	</div>
{/snippet}

<header class="page-header">
	<h1 class="page-title">Blockquote</h1>
	<p class="page-desc text-secondary">A quotation with a rule, a glyph and an attribution.</p>
</header>

<article class="page-content">
	<PreviewStage demo="quote" demos={demos} title="Quote" description="The shortest form: a quotation with an author and a citation." align="top">
		<div class="box gap-md wfull">
			<Blockquote.Root quote={QUOTE} author={AUTHOR} citation={CITATION} />
			<Blockquote.Root quote={QUOTE} author={AUTHOR} citation={CITATION} icon={false} />
		</div>
	</PreviewStage>

	<PreviewStage demo="rules" demos={demos} title="Rules" description="The left rule at every weight, ending with none." align="top">
		<div class="box gap-md wfull">
			{#each RULES as border (border)}
				<Blockquote.Root {border} quote={LONG} author={AUTHOR} />
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage demo="accent" demos={demos} title="Accent" description="Glyph colour steps and a swap of the glyph itself." align="top">
		<div class="box gap-md wfull">
			{#each ACCENTS as accent (accent)}
				<Blockquote.Root {accent} quote={QUOTE} author={AUTHOR} />
			{/each}
			<Blockquote.Root icon={luTextQuote} accent="theme-down" quote={QUOTE} citation={CITATION} />
		</div>
	</PreviewStage>

	<PreviewStage demo="rich" demos={demos} title="Rich" description="Children and an authorSnippet replacing the plain strings." align="top">
		<div class="box gap-md wfull">
			<Blockquote.Root author={AUTHOR}>
				<p class="text-primary lh15">{LONG}</p>
				<p class="text-secondary text-sm lh16">
					Recorded onto a loop of tape, then transcribed back by hand.
				</p>
			</Blockquote.Root>
			<Blockquote.Root authorSnippet={authorByline} quote={QUOTE} textSize="text-bs" />
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
