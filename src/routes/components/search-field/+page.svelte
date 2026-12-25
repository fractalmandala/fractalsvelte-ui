<script lang="ts">
	import { SearchField } from '@fractaldesign/fractalsvelte-ui/search-field';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/search-field/api.md?raw';
	import comments from '../../../lib/components/search-field/comments.md?raw';
	import demos from '../../../lib/components/search-field/demos.md?raw';

	let query = $state('');
	let loadingQuery = $state('bits');
	let busy = $state(false);
	let disabledQuery = $state('frozen');
	let invalidQuery = $state('bad input!');
	let mdQuery = $state('h-md');
	let lgQuery = $state('h-lg');
	let xlQuery = $state('h-xl');
	let submitQuery = $state('');
	let submissions = $state<string[]>([]);
	let loadingTimer: ReturnType<typeof setTimeout> | undefined;

	function startLoading(): void {
		busy = true;
		if (loadingTimer) clearTimeout(loadingTimer);
		loadingTimer = setTimeout(() => {
			busy = false;
		}, 1200);
	}

	function handleSubmit(next: string): void {
		submissions = [`${next} @ ${new Date().toLocaleTimeString()}`, ...submissions].slice(0, 6);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Search Field</h1>
	<p class="page-desc text-secondary">
		Native search input with icon, clear button, loading state, and Enter-to-submit callback.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic"
		description="Type to bind a value; the clear button appears while the field has text."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<SearchField.Root bind:value={query} placeholder="Search library..." />
			<div class="row ycenter gap-sm text-sm text-secondary">
				<span>value:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{query || 'empty'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="states"
		demos={demos}
		title="States"
		description="Loading spinner, disabled field, and invalid border."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<SearchField.Root
				bind:value={loadingQuery}
				oninput={startLoading}
				loading={busy}
				placeholder="Debounced search..."
			/>
			<SearchField.Root value={disabledQuery} disabled placeholder="Locked..." />
			<SearchField.Root bind:value={invalidQuery} invalid placeholder="Slug..." />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes"
		demos={demos}
		title="Sizes & Shortcut"
		description="Height rungs h-md to h-xl; idle empty fields can hint a shortcut key."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<SearchField.Root bind:value={mdQuery} size="h-md" />
			<SearchField.Root bind:value={lgQuery} size="h-lg" shortcut="⌘K" />
			<SearchField.Root size="h-xl" shortcut="⌘K" placeholder="Empty shows the hint" />
		</div>
	</PreviewStage>

	<PreviewStage
		demo="submit"
		demos={demos}
		title="Submit"
		description="Press Enter to push the current value into the event log."
		align="top"
		logs={submissions}
	>
		<div class="box gap-md wfull measure-md">
			<SearchField.Root
				bind:value={submitQuery}
				onsubmit={handleSubmit}
				placeholder="Query to run, press Enter..."
			/>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
