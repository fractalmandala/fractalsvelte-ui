<script lang="ts">
	import { Input } from '@fractaldesign/fractalsvelte-ui/input';
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';
	import { TextReveal, TEXT_REVEAL_ENTERS } from '@fractaldesign/fractalsvelte-ui/text-reveal';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/text-reveal/api.md?raw';
	import comments from '../../../lib/components/text-reveal/comments.md?raw';
	import demos from '../../../lib/components/text-reveal/demos.md?raw';

	const HEADLINE = 'Type that arrives\nword by word\nout of its own line box.';
	const LETTERS = 'Assembling letters';
	const SAMPLE = 'Same copy, different origin';
	const HAND_LINES = ['Composed by hand', 'Two Line parts', 'One offset each'];
	const BARE = ['bare', 'segments', 'in', 'any', 'container'];

	let replay = $state(0);
	let letters = $state(LETTERS);
	let softClip = $state(true);

	function play() {
		replay += 1;
	}
</script>

<header class="page-header">
	<h1 class="page-title">Text Reveal</h1>
	<p class="page-desc text-secondary">
		Copy that surfaces piece by piece, staggered across every line, with no stylesheet behind it.
	</p>
</header>

<article class="page-content">
	{#snippet replayControls()}
		<div class="row wrap ycenter gap-md">
			<button type="button" class="tag row ycenter pointer focus-ring press mincurved" onclick={play}>
				Replay the reveal
			</button>
			<label class="row ycenter gap-sm text-sm text-secondary">
				<Switch.Root bind:checked={softClip} />
				Clip each segment
			</label>
		</div>
	{/snippet}

	<PreviewStage
		demo="headline"
		demos={demos}
		title="Headline"
		description="Each line is a flex row of clipped word segments; the running index keeps the stagger continuous across the break."
		align="top"
		controls={replayControls}
	>
		{#key replay}
			<TextReveal.Root text={HEADLINE} clip={softClip} class="text-3xl weight-700 measure-md" />
		{/key}
	</PreviewStage>

	<PreviewStage
		demo="characters"
		demos={demos}
		title="Characters"
		description="unit char assembles the line letter by letter; the field rewrites the copy and only the changed positions replay."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			{#key replay}
				<TextReveal.Root
					text={letters}
					unit="char"
					gap=""
					enter="edge-top"
					stagger={34}
					spring="gentle"
					class="text-2xl weight-600"
				/>
			{/key}
			<Input.Root bind:value={letters} size="h-md" textSize="text-sm" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="enters"
		demos={demos}
		title="Enter origins"
		description="One copy rendered through every enter class the motion vocabulary ships."
		align="top"
	>
		<div class="box gap-lg wfull">
			<button type="button" class="tag row ycenter pointer focus-ring press mincurved" onclick={play}>
				Replay every variant
			</button>
			<div class="grid grid-2 gap-lg">
				{#each TEXT_REVEAL_ENTERS as enter (enter)}
					<div class="box gap-xs wfull min0">
						{#key replay}
							<TextReveal.Root
								{enter}
								text={SAMPLE}
								stagger={45}
								spring="snappy"
								class="text-lg weight-600"
							/>
						{/key}
						<span class="text-xs text-muted font-mono">enter-{enter}</span>
					</div>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="compose"
		demos={demos}
		title="Composed by hand"
		description="The root body can be authored: Line parts with explicit offsets, or bare Segments in any container."
		align="top"
	>
		<div class="box gap-lg wfull measure-md">
			{#key replay}
				<TextReveal.Root text={HAND_LINES.join(' ')} clip={false} class="text-2xl weight-600">
					{#each HAND_LINES as line, lineIndex (lineIndex)}
						<TextReveal.Line text={line} offset={lineIndex * 3} />
					{/each}
				</TextReveal.Root>
			{/key}
			{#key replay}
				<div class="box gap-xs wfull min0">
					<span class="sr-only">{BARE.join(' ')}</span>
					<div class="row wrap gap-sm">
						{#each BARE as piece, index (index)}
							<TextReveal.Segment text={piece} {index} class="text-lg weight-600" />
						{/each}
					</div>
				</div>
			{/key}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
