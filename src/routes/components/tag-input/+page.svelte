<script lang="ts">
	import { TagInput } from '@fractaldesign/fractalsvelte-ui/tag-input';
	import type { Tone } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/tag-input/api.md?raw';
	import comments from '../../../lib/components/tag-input/comments.md?raw';
	import demos from '../../../lib/components/tag-input/demos.md?raw';

	const TONE_ROWS: readonly { tone: Tone; tags: string[] }[] = [
		{ tone: 'neutral', tags: ['neutral'] },
		{ tone: 'info', tags: ['info'] },
		{ tone: 'success', tags: ['success'] },
		{ tone: 'warning', tags: ['warning'] },
		{ tone: 'danger', tags: ['danger'] }
	];

	let tags = $state(['svelte', 'fractalstyler']);
	let capped = $state(['urgent']);
	let toneTags = $state<string[]>(['review']);
	let sizeTags = $state(['compact']);
	let disabledTags = $state(['locked']);
	let invalidTags = $state(['bad-slug!']);
</script>

<header class="page-header">
	<h1 class="page-title">Tag Input</h1>
	<p class="page-desc text-secondary">
		A chip-style token field over a real input, with keyboard and screen-reader tag management.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic"
		description="Enter or comma commits the draft; Backspace selects then removes the last tag."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<TagInput.Root bind:value={tags} placeholder="Add a framework" aria-label="Frameworks" />
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span>Tags:</span>
				<span class="px-sm py-xs round text-xs weight-500" data-tone="info">
					{tags.length > 0 ? tags.join(', ') : 'None'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="limits"
		demos={demos}
		title="Max And Duplicates"
		description="max caps the count at three; duplicate typing selects the existing chip instead."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<TagInput.Root
				bind:value={capped}
				max={3}
				placeholder="Up to three tags"
				aria-label="Capped tags"
			/>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span>Count:</span>
				<span class="px-sm py-xs round text-xs weight-500" data-tone="warning">{capped.length} / 3</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones"
		description="The same tag chip rendered across the five semantic tones."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			{#each TONE_ROWS as row (row.tone)}
				<TagInput.Root value={row.tags} tone={row.tone} disabled aria-label={`${row.tone} tone`} />
			{/each}
			<div class="text-xs text-muted">
				Editing row below keeps its chips in the theme-neutral fill.
			</div>
			<TagInput.Root bind:value={toneTags} placeholder="Add a neutral tag" aria-label="Editable tags" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes"
		description="Field frame height from h-md to h-xl; chips keep their own compact rung."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<TagInput.Root value={sizeTags} size="h-md" disabled aria-label="Medium field" />
			<TagInput.Root value={sizeTags} size="h-lg" disabled aria-label="Large field" />
			<TagInput.Root value={sizeTags} size="h-xl" disabled aria-label="Extra large field" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="states"
		demos={demos}
		title="Disabled And Invalid"
		description="A locked field that cannot be edited, and an invalid field flagged for the screen reader."
		align="top"
	>
		<div class="row wrap xcenter ytop gap-xl wfull measure-lg">
			<div class="box gap-sm wfull">
				<div class="text-xs text-muted tt-u weight-600">Disabled</div>
				<TagInput.Root value={disabledTags} disabled aria-label="Disabled tags" />
			</div>
			<div class="box gap-sm wfull">
				<div class="text-xs text-muted tt-u weight-600">Invalid</div>
				<TagInput.Root bind:value={invalidTags} invalid aria-label="Invalid tags" />
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
