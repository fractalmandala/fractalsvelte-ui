<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luSend } from '@fractaldesign/icons/lucide';
	import { SwipeActions, type SwipeAction } from '@fractaldesign/fractalsvelte-ui/swipe-actions';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/swipe-actions/api.md?raw';
	import comments from '../../../lib/components/swipe-actions/comments.md?raw';
	import demos from '../../../lib/components/swipe-actions/demos.md?raw';

	let lastTrailing = $state('nothing yet');
	let lastBoth = $state('nothing yet');
	let lastFull = $state('swipe a row fully and release');
	let keyboardOpen = $state(false);
	let lastTone = $state('nothing yet');

	const TRAILING_ROWS = [
		{ who: 'Nova Reyes', subject: 'Quarterly DSP budget', preview: 'Numbers attached, flagging the plugin line...' },
		{ who: 'Kai Ostrom', subject: 'Token ladder review', preview: 'The measure steps look off after the regen...' },
		{ who: 'Mira Shah', subject: 'Wavetable pass 2', preview: 'Reduced the ripple on the bottom band...' }
	];

	const BOTH_ROWS = [
		{ who: 'Ada Lovelace', subject: 'Engine sync notes' },
		{ who: 'Grace Hopper', subject: 'COBOL is back (lol)' },
		{ who: 'Noor Aziz', subject: 'QA: flaky reveal test' }
	];

	function trailActions(name: string): SwipeAction[] {
		return [
			{
				label: 'Undo',
				tone: 'neutral',
				onSelect: () => {
					lastTrailing = `undid ${name}`;
				}
			},
			{
				label: 'Delete',
				tone: 'danger',
				onSelect: () => {
					lastTrailing = `deleted ${name}`;
				}
			}
		];
	}
</script>

<header class="page-header">
	<h1 class="page-title">Swipe Actions</h1>
	<p class="page-desc text-secondary">
		Pointer-captured, rubber-banded row swipes over actions parked under the row — fully operable
		with keyboard or touch alone.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="trailing"
		demos={demos}
		title="Trailing Actions"
		description="Drag a row left: the track rubber-bands, and past 48px it snaps open on Archive-style actions; release early to snap back. Pressing outside closes the row."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<SwipeActions.Root label="Inbox" gap="gap-sm">
				{#each TRAILING_ROWS as row (row.who)}
					<SwipeActions.Row
						label={`Message from ${row.who}`}
						trailing={trailActions(row.who)}
					>
						<span class="row ycenter xcenter square h-md shrink-0 mincurved bg-panel text-theme">
							<Icon icon={luSend} size={16} />
						</span>
						<span class="box grow min0">
							<span class="truncate text-sm weight-500 text-primary">{row.who}</span>
							<span class="truncate text-xs text-muted">{row.subject} — {row.preview}</span>
						</span>
					</SwipeActions.Row>
				{/each}
			</SwipeActions.Root>
			<p class="text-sm text-secondary">last action: {lastTrailing}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="both-sides"
		demos={demos}
		title="Both Sides"
		description="Leading Pin and Flag park off the left edge, Delete parks off the right; swiping one way pushes the row off the other, and only one row in the list stays open at a time."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<SwipeActions.Root label="Threads" gap="gap-sm">
				{#each BOTH_ROWS as row (row.who)}
					<SwipeActions.Row
						label={`Thread from ${row.who}`}
						leading={[
							{
								label: 'Pin',
								tone: 'accent',
								onSelect: () => {
									lastBoth = `pinned ${row.who}`;
								}
							},
							{
								label: 'Flag',
								tone: 'warning',
								onSelect: () => {
									lastBoth = `flagged ${row.who}`;
								}
							}
						]}
						trailing={[
							{
								label: 'Delete',
								tone: 'danger',
								onSelect: () => {
									lastBoth = `deleted ${row.who}`;
								}
							}
						]}
					>
						<span class="box grow min0">
							<span class="truncate text-sm weight-500 text-primary">{row.who}</span>
							<span class="truncate text-xs text-muted">{row.subject}</span>
						</span>
					</SwipeActions.Row>
				{/each}
			</SwipeActions.Root>
			<p class="text-sm text-secondary">last action: {lastBoth}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="full-swipe"
		demos={demos}
		title="Full Swipe Runs"
		description="With fullSwipe (default), releasing past 85% of the trailing side runs its first action outright and closes the row instead of leaving it open."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<SwipeActions.Root label="Tasks" gap="gap-sm">
				<SwipeActions.Row
					label="Task: ship wave 78"
					trailing={[
						{
							label: 'Done',
							tone: 'success',
							onSelect: () => {
								lastFull = 'completed "ship wave 78"';
							}
						}
					]}
				>
					<span class="truncate text-sm text-primary grow min0">Ship wave 78 lanes</span>
				</SwipeActions.Row>
				<SwipeActions.Row
					label="Task: review tokens"
					trailing={[
						{
							label: 'Done',
							tone: 'success',
							onSelect: () => {
								lastFull = 'completed "review tokens"';
							}
						}
					]}
				>
					<span class="truncate text-sm text-primary grow min0">Review fractalstyler gaps</span>
				</SwipeActions.Row>
			</SwipeActions.Root>
			<p class="text-sm text-secondary">{lastFull}</p>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="keyboard"
		demos={demos}
		title="Keyboard, No Swipe"
		description="Tab onto a row, ArrowRight reveals the trailing actions, Tab walks into the buttons, Enter runs one, Escape hides them; focusing a parked button auto-reveals its side. bind:open is mirrored live."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<SwipeActions.Root label="Shortcuts drill" gap="gap-sm">
				<SwipeActions.Row
					bind:open={keyboardOpen}
					label="Row: quarterly report"
					trailing={[
						{
							label: 'Archive',
							tone: 'neutral',
							onSelect: () => {
								lastTrailing = 'archived the quarterly report';
							}
						},
						{
							label: 'Delete',
							tone: 'danger',
							onSelect: () => {
								lastTrailing = 'deleted the quarterly report';
							}
						}
					]}
				>
					<span class="box grow min0">
						<span class="truncate text-sm weight-500 text-primary">Quarterly report.pdf</span>
						<span class="truncate text-xs text-muted">Focus me, then try ArrowRight, Tab, Enter, Escape</span>
					</span>
				</SwipeActions.Row>
			</SwipeActions.Root>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span class="text-muted">revealed (bind:open):</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{keyboardOpen ? 'true' : 'false'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="tones"
		demos={demos}
		title="Tones and keepRow"
		description="Every tone maps to a registry button variant; the Edit action sets keepRow so running it leaves the row revealed for follow-up work."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<SwipeActions.Root label="Tone samples" gap="gap-sm">
				<SwipeActions.Row
					label="Row: tone sample"
					trailing={[
						{
							label: 'Edit',
							tone: 'neutral',
							keepRow: true,
							onSelect: () => {
								lastTone = 'edit ran (keepRow: row stays open)';
							}
						},
						{
							label: 'Send',
							tone: 'accent',
							onSelect: () => {
								lastTone = 'accent send ran';
							}
						},
						{
							label: 'Snooze',
							tone: 'info',
							onSelect: () => {
								lastTone = 'info snooze ran';
							}
						},
						{
							label: 'Archive',
							tone: 'success',
							onSelect: () => {
								lastTone = 'success archive ran';
							}
						},
						{
							label: 'Spam',
							tone: 'warning',
							disabled: true,
							onSelect: () => {
								lastTone = 'you should not see this';
							}
						},
						{
							label: 'Delete',
							tone: 'danger',
							onSelect: () => {
								lastTone = 'danger delete ran';
							}
						}
					]}
				>
					<span class="truncate text-sm text-primary grow min0">
						Swipe left slowly — six tones are parked under this row.
					</span>
				</SwipeActions.Row>
			</SwipeActions.Root>
			<p class="text-sm text-secondary">{lastTone}</p>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
