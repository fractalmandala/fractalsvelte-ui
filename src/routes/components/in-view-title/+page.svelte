<script lang="ts">
	import {
		InViewTitle,
		IN_VIEW_VARIANTS,
		type InViewTitleVariant
	} from '@fractaldesign/fractalsvelte-ui/in-view-title';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/in-view-title/api.md?raw';
	import comments from '../../../lib/components/in-view-title/comments.md?raw';
	import demos from '../../../lib/components/in-view-title/demos.md?raw';

	const TITLES = [
		'The lane writes its own files',
		'Motion lives in the vocabulary',
		'Stagger comes from an index',
		'The stylesheet stays empty'
	];
	const CHAPTER = ['Chapter Nine', 'The long table'];
	const MARKS = ['i', 'n', 'v', 'i', 'e', 'w'];

	let replay = $state(0);
	let revealed = $state(0);
	let variant = $state<InViewTitleVariant>('word');

	function arm() {
		replay += 1;
	}
</script>

<header class="page-header">
	<h1 class="page-title">In View Title</h1>
	<p class="page-desc text-secondary">
		A display title that waits for the viewport, then reveals itself word by word, line by line, or behind
		a clip.
	</p>
</header>

<article class="page-content">
	{#snippet armControls()}
		<div class="row wrap ycenter gap-md">
			<button type="button" class="tag row ycenter pointer focus-ring press mincurved" onclick={arm}>
				Re-arm the titles
			</button>
			<span class="text-xs text-muted font-mono">run {replay}</span>
		</div>
	{/snippet}

	<PreviewStage
		demo="scroll"
		demos={demos}
		title="Scroll into view"
		description="Scroll the stage: each title is watched by its own IntersectionObserver and reveals when it crosses the threshold."
		stageHeight="sm"
	>
		<div class="box gap-lg wfull">
			{#each TITLES as title, index (index)}
				<p class="text-sm text-muted">
					Scrolling past this block keeps the next title below the fold, so its reveal has something to wait
					for.
				</p>
				{#key replay}
					<InViewTitle.Root text={title} variant="word" stagger={70} threshold={0.6} class="text-2xl weight-700" />
				{/key}
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="variants"
		demos={demos}
		title="Recipes"
		description="Every variant in one table: word, line, blur, tracking and wipe, each on its own motion track."
		align="top"
		controls={armControls}
	>
		<div class="box gap-lg wfull">
			<div class="grid grid-1 gap-xs">
				{#each IN_VIEW_VARIANTS as name (name)}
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
							name === variant ? 'selected' : undefined
						]}
						onclick={() => {
							variant = name;
							arm();
						}}
					>
						variant={name}
					</button>
				{/each}
			</div>
			{#key replay}
				<InViewTitle.Root
					text="Reveal the heading"
					{variant}
					stagger={90}
					spring="gentle"
					class="text-3xl weight-700 measure-md"
				/>
			{/key}
			<div class="box gap-md wfull">
				{#each IN_VIEW_VARIANTS as name (name)}
					<div class="box gap-xs wfull min0">
						{#key replay}
							<InViewTitle.Root
								text="Same copy each way"
								variant={name}
								stagger={60}
								class="text-lg weight-600"
							/>
						{/key}
						<span class="text-xs text-muted font-mono">{name}</span>
					</div>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="replay"
		demos={demos}
		title="Replay on every entry"
		description="once={false} keeps the observer alive, so leaving the stage hides the title and entering again replays it."
		stageHeight="sm"
	>
		<div class="box gap-lg wfull">
			{#each [true, false] as once ('once-' + once)}
				<div class="box gap-sm wfull min0">
					<span class="text-xs text-muted font-mono">once={once}</span>
					<InViewTitle.Root
						text="Watches both ways"
						variant="line"
						{once}
						threshold={0.9}
						class="text-xl weight-600"
					/>
				</div>
				<p class="text-sm text-muted">
					Scroll so this pair leaves the stage together and watch which one is still standing when it comes
					back.
				</p>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="compose"
		demos={demos}
		title="Composed"
		description="Explicit lines drive the wipe recipe, and Segment parts can be indexed by hand."
		align="top"
		controls={armControls}
	>
		<div class="box gap-lg wfull measure-md">
			{#key replay}
				<InViewTitle.Root
					text="Chapter Nine"
					variant="wipe"
					lines={CHAPTER}
					stagger={140}
					spring="slow"
					class="text-3xl weight-700"
				/>
			{/key}
			{#key replay}
				<div class="box gap-xs wfull min0">
					<span class="sr-only">hand indexed letters</span>
					<div class="row wrap gap-xs">
						{#each MARKS as letter, index (index)}
							<InViewTitle.Segment
								text={letter}
								{index}
								inView={index < revealed}
								class="text-2xl weight-700"
							/>
						{/each}
					</div>
					<div class="row wrap ycenter gap-md">
						<button
							type="button"
							class="tag row ycenter pointer focus-ring press mincurved"
							onclick={() => {
								revealed = revealed >= MARKS.length ? 0 : revealed + 1;
							}}
						>
							Step the letters
						</button>
						<span class="text-xs text-muted font-mono">{revealed} of {MARKS.length} in view</span>
					</div>
				</div>
			{/key}
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
