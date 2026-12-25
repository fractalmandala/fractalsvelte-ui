<script lang="ts">
	import {
		TextMorph,
		TEXT_MORPH_ENTERS,
		TEXT_MORPH_SPRINGS
	} from '@fractaldesign/fractalsvelte-ui/text-morph';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/text-morph/api.md?raw';
	import comments from '../../../lib/components/text-morph/comments.md?raw';
	import demos from '../../../lib/components/text-morph/demos.md?raw';

	const MODES = ['Draft', 'Reviewing', 'Published', 'Archived'] as const;
	const STATUSES = [
		'Saving the draft',
		'Reading the draft',
		'Shipping the release',
		'Archiving the release'
	] as const;
	const WORDS = ['Blur', 'Slide', 'Scale', 'Reveal', 'Stretch'] as const;
	const TOKENS = ['zero', 'css', 'motion', 'vocabulary', 'live', 'again'] as const;

	let mode = $state<string>(MODES[0]);
	let statusIndex = $state(0);
	let cycleWord = $state<(typeof WORDS)[number]>(WORDS[0]);
	let morphLog = $state<string[]>([]);

	function stamp(message: string) {
		const at = new Date().toLocaleTimeString([], {
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});
		return `${at} ${message}`;
	}

	function pickMode(next: string) {
		mode = next;
		morphLog = [...morphLog.slice(-5), stamp(`label is now ${next}`)];
	}

	function nextStatus() {
		statusIndex = (statusIndex + 1) % STATUSES.length;
	}

	function nextWord() {
		cycleWord = WORDS[(WORDS.indexOf(cycleWord) + 1) % WORDS.length];
	}

	const statusWords = $derived(STATUSES[statusIndex].split(' '));
</script>

<header class="page-header">
	<h1 class="page-title">Text Morph</h1>
	<p class="page-desc text-secondary">
		A label that changes letter by letter: untouched glyphs stay put, changed ones spring in.
	</p>
</header>

<article class="page-content">
	{#snippet modeControls()}
		<div class="row wrap gap-sm">
			{#each MODES as name (name)}
				<button
					type="button"
					class={[
						'tag',
						'row',
						'ycenter',
						'pointer',
						'focus-ring',
						'press',
						'mincurved',
						name === mode ? 'selected' : undefined
					]}
					onclick={() => pickMode(name)}
				>
					{name}
				</button>
			{/each}
		</div>
	{/snippet}

	<PreviewStage
		demo="label-swap"
		demos={demos}
		title="Label swap"
		description="Pick a state. Only the glyphs whose character changed at that position replay anim-in, staggered by their index."
		align="top"
		controls={modeControls}
		logs={morphLog}
	>
		<div class="box gap-md wfull">
			<TextMorph.Root text={mode} unit="char" enter="scale" spring="gentle" class="text-3xl weight-700" />
			<span class="text-sm text-muted">The same label at word granularity:</span>
			<TextMorph.Root text={mode} unit="word" enter="up" spring="snappy" class="text-lg" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="word-unit"
		demos={demos}
		title="Word unit"
		description="Sentences morph a whole word at a time, so shared words never leave their line box."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<TextMorph.Root
				text={STATUSES[statusIndex]}
				unit="word"
				enter="left"
				spring="bouncy"
				stagger={40}
				class="text-2xl weight-600"
			/>
			<div class="row wrap ycenter gap-md">
				<button
					type="button"
					class="tag row ycenter pointer focus-ring press mincurved"
					onclick={nextStatus}
				>
					Rewrite the sentence
				</button>
				<span class="text-xs text-muted font-mono">{statusWords.length} segments</span>
			</div>
			<div class="row wrap gap-sm">
				{#each statusWords as word, index (index)}
					<span class="text-xs text-muted font-mono">{index}:{word}</span>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="entrances"
		demos={demos}
		title="Entrances and springs"
		description="Every enter origin feeds the same keyframe; every spring recipe retunes its duration and easing."
		align="top"
	>
		<div class="box gap-lg wfull">
			<div class="row wrap ycenter gap-md">
				<button type="button" class="tag row ycenter pointer focus-ring press mincurved" onclick={nextWord}>
					Change every label
				</button>
				<span class="text-xs text-muted font-mono">{cycleWord}</span>
			</div>
			<div class="grid grid-2 gap-md">
				{#each TEXT_MORPH_ENTERS as enter (enter)}
					<div class="row wrap ycenter gap-md min0">
						<TextMorph.Root text={cycleWord} {enter} class="text-xl weight-600" />
						<span class="text-xs text-muted font-mono">enter-{enter}</span>
					</div>
				{/each}
			</div>
			<div class="grid grid-2 gap-md">
				{#each TEXT_MORPH_SPRINGS as spring (spring)}
					<div class="row wrap ycenter gap-md min0">
						<TextMorph.Root text={cycleWord} {spring} enter="blur" class="text-xl weight-600" />
						<span class="text-xs text-muted font-mono">spring-{spring}</span>
					</div>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="compose"
		demos={demos}
		title="Composed segments"
		description="TextMorph.Segment is public, so any list can carry the stagger by hand. The second row sits in an animated={false} root."
		align="top"
	>
		<div class="box gap-lg wfull">
			<div class="row wrap gap-sm">
				{#each TOKENS as token, index (index)}
					<TextMorph.Segment text={token} {index} class="text-lg weight-600" />
				{/each}
			</div>
			<TextMorph.Root text={TOKENS.join(' ')} unit="word" animated={false} class="text-lg weight-600" />
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
