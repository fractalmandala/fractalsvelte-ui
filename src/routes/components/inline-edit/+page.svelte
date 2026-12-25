<script lang="ts">
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import { InlineEdit, type InlineEditPhase } from '@fractaldesign/fractalsvelte-ui/inline-edit';
	import api from '../../../lib/components/inline-edit/api.md?raw';
	import comments from '../../../lib/components/inline-edit/comments.md?raw';
	import demos from '../../../lib/components/inline-edit/demos.md?raw';

	let title = $state('Fracoder shell');
	let titleEditing = $state(false);
	let titlePhase = $state<InlineEditPhase>('idle');
	let titleLogs = $state<string[]>([]);

	let summary = $state('A local-first editor that never leaves the machine.');
	let summaryPhase = $state<InlineEditPhase>('idle');
	let summaryLogs = $state<string[]>([]);

	let slug = $state('fracoder');
	let slugPhase = $state<InlineEditPhase>('idle');

	let notes = $state('Wave five\n  - mention-input\n  - inline-edit\n  - tag');
	let notesPhase = $state<InlineEditPhase>('idle');
	let lockedName = $state('reviewed-by-ars');

	function stamp(message: string) {
		const at = new Date().toLocaleTimeString([], {
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});
		return `${at} ${message}`;
	}

	function saveSlowly(next: string) {
		return new Promise<void>((resolve, reject) => {
			window.setTimeout(() => {
				if (next.toLowerCase().includes('reject')) reject(new Error('offline'));
				else resolve();
			}, 1100);
		});
	}

	function validateSlug(next: string) {
		if (next === '') return 'A slug cannot be empty.';
		if (!/^[a-z0-9-]+$/.test(next)) return 'Lowercase letters, digits and dashes only.';
		return null;
	}
</script>

<header class="page-header">
	<h1 class="page-title">InlineEdit</h1>
	<p class="page-desc text-secondary">
		A value that edits in place: a real button face, a bound field, commit on Enter or blur, cancel
		on Escape, and a pending state that refuses re-entry while a save is in flight.
	</p>
</header>

<article class="page-content">
	{#snippet renameControl()}
		<button
			type="button"
			class="tag row ycenter pointer focus-ring press weight-500 mincurved"
			onclick={() => {
				titleEditing = true;
				titleLogs = [...titleLogs, stamp('opened through bind:editing')];
			}}>
			Open the field
		</button>
	{/snippet}

	<PreviewStage
		demo="title"
		demos={demos}
		title="Click, Enter or F2"
		description="The face is a button, so Tab reaches it and Enter or Space opens it with the whole value selected while a click puts the caret at the end. Enter and blur commit, Escape cancels, and the Actions row mirrors both."
		align="top"
		controls={renameControl}
		logs={titleLogs}
	>
		<div class="box gap-md wfull measure-md">
			<InlineEdit.Root
				bind:value={title}
				bind:editing={titleEditing}
				label="Project name"
				placeholder="Untitled project"
				onPhaseChange={(phase) => (titlePhase = phase)}
				onValueChange={(next) => (titleLogs = [...titleLogs, stamp(`committed ${next}`)])}
			>
				<InlineEdit.Display />
				<InlineEdit.Field />
				<InlineEdit.Actions />
			</InlineEdit.Root>
			<div class="row wrap ycenter gap-md text-xs text-muted tabular-nums">
				<span>phase: {titlePhase}</span>
				<span class="font-mono">value: {title}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="async"
		demos={demos}
		title="Promise Saves"
		description="onSave returns a promise, so the face closes into a saving state that blocks re-entry until it settles. Type the word reject anywhere in the draft and commit to watch the value roll back."
		align="top"
		logs={summaryLogs}
	>
		<div class="box gap-md wfull measure-md">
			<InlineEdit.Root
				bind:value={summary}
				label="Summary"
				onSave={saveSlowly}
				onPhaseChange={(phase) => (summaryPhase = phase)}
				onValueChange={(next) => (summaryLogs = [...summaryLogs, stamp(`wrote ${next}`)])}
			>
				<InlineEdit.Display variant="body" />
				<InlineEdit.Field />
				<InlineEdit.Message />
			</InlineEdit.Root>
			<div class="row wrap ycenter gap-md text-xs text-muted tabular-nums">
				<span>phase: {summaryPhase}</span>
				<span>clicking the dimmed face while saving does nothing</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="validate"
		demos={demos}
		title="Validation Holds The Field"
		description="A draft that fails validate() never leaves the field: it is marked aria-invalid, the message row turns into an alert, and focus is pulled back even when you click away."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<InlineEdit.Root
				bind:value={slug}
				label="Route slug"
				placeholder="route-slug"
				validate={validateSlug}
				onPhaseChange={(phase) => (slugPhase = phase)}
			>
				<InlineEdit.Display variant="body" emptyText="No slug set" />
				<InlineEdit.Field />
				<InlineEdit.Message />
			</InlineEdit.Root>
			<div class="row wrap ycenter gap-md text-xs text-muted tabular-nums">
				<span>phase: {slugPhase}</span>
				<span class="font-mono">committed: {slug}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="multiline"
		demos={demos}
		title="Multiline &amp; Read-only"
		description="multiline moves the field to Textarea.Root, where Shift+Enter breaks a line and Enter still commits. The second value is editable={false}, so its face is inert text."
		align="top"
	>
		<div class="box gap-lg wfull measure-md">
			<InlineEdit.Root
				bind:value={notes}
				label="Release notes"
				multiline
				placeholder="Describe the release"
				onPhaseChange={(phase) => (notesPhase = phase)}
			>
				<InlineEdit.Display variant="body" />
				<InlineEdit.Field />
				<InlineEdit.Actions />
			</InlineEdit.Root>
			<div class="box gap-xs min0">
				<span class="text-xs text-muted">Phase: {notesPhase}</span>
				<InlineEdit.Root bind:value={lockedName} label="Reviewer" editable={false}>
					<InlineEdit.Display variant="body" />
				</InlineEdit.Root>
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
