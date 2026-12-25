<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Toast, createToastController } from '@fractaldesign/fractalsvelte-ui/toast';
	import { TONES, type Tone } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/toast/api.md?raw';
	import comments from '../../../lib/components/toast/comments.md?raw';
	import demos from '../../../lib/components/toast/demos.md?raw';

	const toneToasts = createToastController({ limit: 4 });
	const queueToasts = createToastController({ duration: 6000, limit: 3 });
	const stickyToasts = createToastController({ limit: 4 });
	const actionToasts = createToastController({ duration: 7000, limit: 4 });

	let queueLogs = $state<string[]>([]);
	let actionLogs = $state<string[]>([]);

	let storageOpen = $state(false);
	let surveyOpen = $state(false);

	const TONE_COPY: Record<Tone, { title: string; description: string }> = {
		neutral: { title: 'Draft saved', description: 'Your changes are stored locally.' },
		info: { title: 'New version available', description: 'Reload to update the workbench.' },
		success: { title: 'Export finished', description: 'report.pdf is ready to share.' },
		warning: { title: 'Storage almost full', description: '87% of the quota is used.' },
		danger: { title: 'Sync failed', description: 'The offline queue was kept.' }
	};

	function logQueue(entry: string) {
		queueLogs = [entry, ...queueLogs].slice(0, 12);
	}

	function logAction(entry: string) {
		actionLogs = [entry, ...actionLogs].slice(0, 12);
	}

	function runImport() {
		queueToasts.show({
			id: 'import',
			title: 'Importing dataset…',
			description: '1,204 rows queued.',
			tone: 'info',
			duration: Infinity
		});
		logQueue('Started import (sticky loading toast)');
		setTimeout(() => {
			queueToasts.update('import', {
				title: 'Import complete',
				description: 'All rows landed in the workspace.',
				tone: 'success',
				duration: 4000
			});
			logQueue('Updated import toast in place → success');
		}, 1800);
	}

	function pushFlood() {
		for (let i = 1; i <= 5; i += 1) {
			queueToasts.show({
				id: `flood-${i}`,
				title: `Notification ${i}`,
				description: 'The stack is capped at three records.',
				tone: 'neutral',
				duration: 4000
			});
		}
		logQueue('Pushed 5 toasts into a limit-3 queue');
	}

	function notifyWithUndo() {
		actionToasts.show({
			id: 'archive',
			title: 'Archived 3 projects',
			description: 'This can be undone.',
			tone: 'neutral',
			duration: 7000,
			action: {
				label: 'Undo',
				onClick: () => {
					actionToasts.show({
						title: 'Restored 3 projects',
						tone: 'success',
						duration: 3000
					});
					logAction('Undo action restored the projects');
				}
			}
		});
		logAction('Archived with an Undo action');
	}

	function keepOpenPing() {
		actionToasts.show({
			title: 'Deploy started',
			description: 'The action keeps this toast open.',
			tone: 'info',
			duration: Infinity,
			action: {
				label: 'View logs',
				keepsOpen: true,
				onClick: () => logAction('View logs clicked, toast stays')
			}
		});
	}

	function pinDanger() {
		actionToasts.show({
			id: 'pinned',
			title: 'Payment method expired',
			description: 'Dismissal is disabled until resolved.',
			tone: 'danger',
			duration: Infinity,
			dismissible: false
		});
		logAction('Pinned a non-dismissible danger toast');
	}
</script>

<header class="page-header">
	<h1 class="page-title">Toast</h1>
	<p class="page-desc text-secondary">
		Hand-rolled notification region: imperative controller plus declarative items, countdown
		bars, pause on hover and focus-within, and swipe or Escape dismissal.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones"
		description="One toast per tone. Danger renders as role=alert; the rest announce politely."
		align="top"
	>
		<Toast.Root side="top" align="center" label="Tone examples" controller={toneToasts}>
			<Toast.Stack />
		</Toast.Root>

		<div class="row wrap xcenter ycenter gap-sm">
			{#each TONES as tone (tone)}
				<Button.Root
					variant={tone === 'danger' ? 'danger' : tone === 'success' ? 'primary' : 'outline'}
					size="h-bs"
					onclick={() => toneToasts.show({ ...TONE_COPY[tone], tone })}
				>
					{tone}
				</Button.Root>
			{/each}
		</div>
	</PreviewStage>

	<PreviewStage
		demo="queue"
		demos={demos}
		title="Imperative Queue"
		description="createToastController(): sticky update-in-place, a capped queue, and dismiss-all."
		logs={queueLogs}
		align="top"
	>
		<Toast.Root side="bottom" align="end" label="Queue notifications" controller={queueToasts}>
			<Toast.Stack />
		</Toast.Root>

		<div class="row wrap xcenter ycenter gap-sm">
			<Button.Root variant="primary" size="h-bs" onclick={runImport}>Import (update in place)</Button.Root>
			<Button.Root variant="outline" size="h-bs" onclick={pushFlood}>Flood past the limit</Button.Root>
			<Button.Root variant="outline" size="h-bs" onclick={() => queueToasts.dismiss()}>
				Dismiss all
			</Button.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="declarative"
		demos={demos}
		title="Declarative Items"
		description="Toast.Item written in markup with bind:open and custom children content."
		align="top"
	>
		<Toast.Root side="bottom" align="start" label="Inbox notifications">
			<Toast.Item
				bind:open={storageOpen}
				tone="warning"
				title="Storage almost full"
				description="87% of the workspace quota is used."
				duration={Infinity}
			>
				<div class="row ycenter gap-sm">
					<Button.Root variant="outline" size="h-sm" onclick={() => (storageOpen = false)}>
						Remind me later
					</Button.Root>
					<Button.Root variant="primary" size="h-sm" onclick={() => (storageOpen = false)}>
						Upgrade plan
					</Button.Root>
				</div>
			</Toast.Item>

			<Toast.Item bind:open={surveyOpen} tone="info" title="Weekly survey" duration={Infinity}>
				<p class="text-sm text-secondary">
					Declarative toasts pause while the region is hovered or focused, then dismiss into a
					hidden slot instead of unmounting.
				</p>
				<div class="row ycenter gap-sm">
					<Button.Root variant="link" onclick={() => (surveyOpen = false)}>No thanks</Button.Root>
					<Button.Root variant="primary" size="h-sm" onclick={() => (surveyOpen = false)}>
						Take survey
					</Button.Root>
				</div>
			</Toast.Item>
		</Toast.Root>

		<div class="row wrap xcenter ycenter gap-sm">
			<Button.Root variant="outline" size="h-bs" onclick={() => (storageOpen = true)}>
				Show storage toast
			</Button.Root>
			<Button.Root variant="outline" size="h-bs" onclick={() => (surveyOpen = true)}>
				Show survey toast
			</Button.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="pause-progress"
		demos={demos}
		title="Pause &amp; Progress"
		description="Countdown bars tick down live; hovering the corner or tabbing into a toast pauses every timer in the region."
		align="top"
	>
		<Toast.Root side="top" align="end" label="Timer examples" controller={stickyToasts}>
			<Toast.Stack />
		</Toast.Root>

		<div class="row wrap xcenter ycenter gap-sm">
			<Button.Root
				variant="outline"
				size="h-bs"
				onclick={() =>
					stickyToasts.show({
						title: 'Ten-second countdown',
						description: 'Hover this corner to pause the bar.',
						tone: 'info',
						duration: 10000
					})}
			>
				Push 10s toast
			</Button.Root>
			<Button.Root
				variant="outline"
				size="h-bs"
				onclick={() =>
					stickyToasts.show({
						title: 'Focus me',
						description: 'Press Tab to reach the card; the bar stops while focused.',
						tone: 'success',
						duration: 8000
					})}
			>
				Push focus-test toast
			</Button.Root>
			<Button.Root variant="ghost" size="h-bs" onclick={() => stickyToasts.dismiss()}>Clear</Button.Root>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="actions"
		demos={demos}
		title="Actions &amp; Persistence"
		description="Undo actions, keepsOpen actions, and a non-dismissible pinned toast."
		logs={actionLogs}
		align="top"
	>
		<Toast.Root side="bottom" align="center" label="Action notifications" controller={actionToasts}>
			<Toast.Stack />
		</Toast.Root>

		<div class="row wrap xcenter ycenter gap-sm">
			<Button.Root variant="outline" size="h-bs" onclick={notifyWithUndo}>Archive with Undo</Button.Root>
			<Button.Root variant="outline" size="h-bs" onclick={keepOpenPing}>Deploy (keepsOpen)</Button.Root>
			<Button.Root variant="danger" size="h-bs" onclick={pinDanger}>Pin danger toast</Button.Root>
		</div>

		<p class="text-sm text-secondary">
			Swipe a card horizontally past the threshold to dismiss it, or press Escape while it is
			focused. The pinned toast refuses both.
		</p>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
