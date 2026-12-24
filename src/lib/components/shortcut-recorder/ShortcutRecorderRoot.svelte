<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, Gap, Size } from '../../tokens.js';
	import ShortcutRecorderHint from './ShortcutRecorderHint.svelte';
	import ShortcutRecorderTrigger from './ShortcutRecorderTrigger.svelte';
	import { setShortcutRecorderContext } from './context.js';
	import {
		detectShortcutPlatform,
		parseChord,
		type ShortcutChord,
		type ShortcutHintTone,
		type ShortcutPlatform,
		type ShortcutPlatformTarget
	} from './shortcut-recorder-tokens.js';

	export interface ShortcutRecorderRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'role'> {
		value?: string;
		detail?: ShortcutChord | null;
		recording?: boolean;
		platform?: ShortcutPlatform;
		requireModifier?: boolean;
		reserved?: readonly string[];
		helper?: string;
		placeholder?: string;
		recordingText?: string;
		label?: string;
		disabled?: boolean;
		showTrigger?: boolean;
		showHint?: boolean;
		size?: Size;
		shape?: ControlShape;
		gap?: Gap;
		onValueChange?: (value: string, detail: ShortcutChord | null) => void;
		onRecordingChange?: (recording: boolean) => void;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		value = $bindable(''),
		detail = $bindable(null),
		recording = $bindable(false),
		platform = 'auto',
		requireModifier = true,
		reserved = [],
		helper = '',
		placeholder = 'No shortcut',
		recordingText = 'Press a key combination',
		label = 'Keyboard shortcut',
		disabled = false,
		showTrigger = true,
		showHint = true,
		size = 'h-lg',
		shape = 'modern',
		gap = 'gap-xs',
		onValueChange,
		onRecordingChange,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ShortcutRecorderRootProps = $props();

	let detected = $state<ShortcutPlatformTarget>('mac');
	let notice = $state('');
	let tone = $state<ShortcutHintTone>('muted');

	const target = $derived<ShortcutPlatformTarget>(platform === 'auto' ? detected : platform);
	const chord = $derived<ShortcutChord | null>(
		detail ?? (value ? parseChord(value, target) : null)
	);
	const message = $derived(notice ? notice : recording ? recordingText : helper);

	function setRecording(next: boolean) {
		if (recording === next) return;
		recording = next;
		onRecordingChange?.(next);
	}

	function begin() {
		if (disabled) return;
		notice = '';
		tone = 'info';
		setRecording(true);
	}

	function cancel() {
		setRecording(false);
		notice = '';
		tone = 'muted';
	}

	function commit(next: ShortcutChord) {
		value = next.value;
		detail = next;
		setRecording(false);
		notice = `Recorded ${next.display}`;
		tone = 'info';
		onValueChange?.(next.value, next);
	}

	function commitEmpty() {
		value = '';
		detail = null;
		setRecording(false);
		notice = helper ? '' : 'Shortcut cleared';
		tone = 'muted';
		onValueChange?.('', null);
	}

	function reject(text: string) {
		notice = text;
		tone = 'danger';
	}

	function guard(next: ShortcutChord | null) {
		if (disabled || !next) return;
		if (requireModifier && next.modifiers.length === 0) {
			reject('Add a modifier key to the shortcut');
			return;
		}
		const blocked = reserved.some((entry) => entry.trim().toLowerCase() === next.value);
		if (blocked) {
			reject(`${next.display} is reserved`);
			return;
		}
		commit(next);
	}

	setShortcutRecorderContext({
		value: () => value,
		chord: () => chord,
		recording: () => recording,
		disabled: () => disabled,
		placeholder: () => placeholder,
		recordingLabel: () => recordingText,
		platform: () => target,
		message: () => message,
		tone: () => tone,
		begin,
		commit: guard,
		commitEmpty,
		cancel,
		reject
	});

	$effect(() => {
		detected = detectShortcutPlatform();
	});
</script>

<div
	bind:this={ref}
	class={['box gap-xs wfull min0', className]}
	data-slot="shortcut-recorder-root"
	{...restProps}
>
	<div
		class={['field border bg-input row ycenter wmax shrink-0 min0 px-sm', size, shape, gap]}
		data-slot="shortcut-recorder-field"
		data-state={recording ? 'recording' : undefined}
	>
		{#if showTrigger}
			<ShortcutRecorderTrigger {label} />
		{/if}
		{@render children?.()}
	</div>
	{#if showHint}
		<ShortcutRecorderHint />
	{/if}
</div>
