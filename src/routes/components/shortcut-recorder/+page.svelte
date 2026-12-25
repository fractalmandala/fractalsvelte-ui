<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCommand, luZap } from '@fractaldesign/icons/lucide';
	import { ShortcutRecorder, detectShortcutPlatform } from '@fractaldesign/fractalsvelte-ui/shortcut-recorder';
	import type { ShortcutChord } from '@fractaldesign/fractalsvelte-ui/shortcut-recorder';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import Readout from '../../../workbench/Readout.svelte';
	import api from '../../../lib/components/shortcut-recorder/api.md?raw';
	import comments from '../../../lib/components/shortcut-recorder/comments.md?raw';
	import demos from '../../../lib/components/shortcut-recorder/demos.md?raw';

	let basicValue = $state('mod+k');
	let basicDetail = $state<ShortcutChord | null>(null);
	let basicRecording = $state(false);
	let basicLog = $state<string[]>([]);

	let guardedValue = $state('');
	let guardedLog = $state<string[]>([]);

	let sharedChord = $state('mod+shift+k');
	let autoPlatform = $state('mac');

	let customValue = $state('');

	const RESERVED: readonly string[] = ['mod+k', 'mod+shift+p'];

	const REFERENCE_ROWS: readonly { label: string; value: string }[] = [
		{ label: 'Command palette', value: 'mod+shift+p' },
		{ label: 'Toggle sidebar', value: 'cmd+b' },
		{ label: 'Go to line', value: 'ctrl+g' },
		{ label: 'Focus editor', value: 'mod+alt+right' }
	];

	$effect(() => {
		autoPlatform = detectShortcutPlatform();
	});

	function noteBasic(next: string, detail: ShortcutChord | null) {
		basicLog = [
			next ? `committed ${next} · display ${detail?.display ?? ''}` : 'cleared',
			...basicLog
		].slice(0, 6);
	}

	function noteGuarded(next: string) {
		guardedLog = [next ? `accepted ${next}` : 'cleared', ...guardedLog].slice(0, 6);
	}
</script>

<header class="page-header">
	<h1 class="page-title">Shortcut Recorder</h1>
	<p class="page-desc text-secondary">
		Click to capture a key combination, render it with the kbd family, normalise modifier glyphs per
		platform and bind the result as a stable string.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Record And Clear"
		description="One bindable string holds the chord; Escape cancels, Backspace clears, and the structured detail carries ids and cap labels."
		align="top"
		logs={basicLog}
	>
		<div class="box gap-md wfull measure-lg">
			<ShortcutRecorder.Root
				bind:value={basicValue}
				bind:detail={basicDetail}
				bind:recording={basicRecording}
				label="Command palette"
				helper="Click the field, then press a modifier and a key."
				onValueChange={noteBasic}
			>
				<ShortcutRecorder.Clear />
			</ShortcutRecorder.Root>
			<div class="row wrap ytop gap-lg">
				<div class="box gap-sm min0">
					<Readout label="value" value={basicValue || 'empty'} />
					<Readout label="recording" value={String(basicRecording)} />
				</div>
				<div class="box gap-sm min0">
					<Readout label="keys" value={basicDetail ? basicDetail.keys.join(' + ') : '—'} />
					<Readout
						label="modifiers"
						value={basicDetail && basicDetail.modifiers.length ? basicDetail.modifiers.join(' + ') : 'none'}
					/>
				</div>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="guardrails"
		demos={demos}
		title="Required Modifiers And Reserved Chords"
		description="A bare key or a chord in the reserved list is refused with a danger hint, and the previous binding survives."
		align="top"
		logs={guardedLog}
	>
		<div class="box gap-md wfull measure-lg">
			<ShortcutRecorder.Root
				bind:value={guardedValue}
				label="Quick action"
				platform="auto"
				reserved={RESERVED}
				requireModifier
				helper="Try a plain letter, then mod+k."
				onValueChange={noteGuarded}
			>
				<ShortcutRecorder.Clear />
			</ShortcutRecorder.Root>
			<ShortcutRecorder.Root
				value="mod+shift+p"
				label="System shortcut"
				disabled
				helper="Disabled: capture, clear and commit are all blocked."
			>
				<ShortcutRecorder.Clear />
			</ShortcutRecorder.Root>
			<div class="text-xs text-muted">
				Reserved chords are compared against the canonical string, so both cmd and win spellings of a
				blocked combination are refused.
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="platform-glyphs"
		demos={demos}
		title="One Chord, Three Platforms"
		description="All three fields are bound to the same stored string; only the rendered glyph set differs."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<div class="box gap-xs min0">
				<span class="text-xs text-muted">platform="mac"</span>
				<ShortcutRecorder.Root
					bind:value={sharedChord}
					platform="mac"
					label="Palette on macOS"
					showHint={false}
				>
					<ShortcutRecorder.Clear />
				</ShortcutRecorder.Root>
			</div>
			<div class="box gap-xs min0">
				<span class="text-xs text-muted">platform="other"</span>
				<ShortcutRecorder.Root
					bind:value={sharedChord}
					platform="other"
					label="Palette on Windows"
					showHint={false}
				>
					<ShortcutRecorder.Clear />
				</ShortcutRecorder.Root>
			</div>
			<div class="box gap-xs min0">
				<span class="text-xs text-muted">
					platform="auto" · detected on this machine: {autoPlatform}
				</span>
				<ShortcutRecorder.Root
					bind:value={sharedChord}
					platform="auto"
					label="Palette on this machine"
					helper="mod maps to ⌘ on macOS and to Ctrl everywhere else."
				>
					<ShortcutRecorder.Clear />
				</ShortcutRecorder.Root>
			</div>
			<Readout label="stored value" value={sharedChord || 'empty'} />
		</div>
	</PreviewStage>

	{#snippet body(active: boolean)}
		<span class={['row', 'ycenter', 'gap-xs', active ? 'text-info' : 'text-primary']}>
			<Icon icon={active ? luZap : luCommand} size={14} />
			<span class={['text-sm', 'weight-500']}>
				{active ? 'Listening' : customValue || 'Record'}
			</span>
		</span>
	{/snippet}
	<PreviewStage
		demo="custom-slots"
		demos={demos}
		title="Composed Parts"
		description="showTrigger={false} plus a children snippet builds a custom button body, and Chord renders outside any recorder as a read-only cap set."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<ShortcutRecorder.Root
				bind:value={customValue}
				label="Reveal changes"
				platform="auto"
				size="h-xl"
				shape="round"
				showTrigger={false}
				placeholder="Unbound"
				recordingText="Press a combination now"
				helper="The field frame, the trigger body and the hint are separate parts."
			>
				<ShortcutRecorder.Trigger children={body} />
				<ShortcutRecorder.Hint tone="info" textSize="text-xs" class="push-left" />
				<ShortcutRecorder.Clear />
			</ShortcutRecorder.Root>
			<div class="box gap-sm mincurved border bg-panel pad-sm wfull min0">
				{#each REFERENCE_ROWS as row (row.value)}
					<div class="row wrap ycenter gap-md min0">
						<span class="text-sm text-secondary wmin-sm">{row.label}</span>
						<span class="row ycenter gap-xs push-left">
							<ShortcutRecorder.Chord value={row.value} platform="mac" />
						</span>
						<span class="row ycenter gap-xs">
							<ShortcutRecorder.Chord value={row.value} platform="other" />
						</span>
					</div>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
