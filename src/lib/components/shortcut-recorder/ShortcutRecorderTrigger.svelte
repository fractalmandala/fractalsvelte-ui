<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luKeyboard } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import type { ControlShape, Gap, InlineSurface, Size, TextColor, TextSize } from '../../tokens.js';
	import ShortcutRecorderChord from './ShortcutRecorderChord.svelte';
	import { useShortcutRecorderContext } from './context.js';
	import { ariaShortcuts, isModifierKey, normalizeShortcut } from './shortcut-recorder-tokens.js';

	export interface ShortcutRecorderTriggerProps
		extends Omit<
				HTMLButtonAttributes,
				'class' | 'children' | 'onclick' | 'onkeydown' | 'value' | 'role' | 'tabindex' | 'aria-pressed'
			> {
		label?: string;
		size?: Size;
		shape?: ControlShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		gap?: Gap;
		iconSize?: number;
		ref?: HTMLButtonElement | null;
		onclick?: (event: MouseEvent & { currentTarget: HTMLButtonElement }) => void;
		class?: ClassValue;
		children?: Snippet<[boolean]>;
	}

	let {
		label,
		size = 'h-bs',
		shape = 'mincurved',
		surface = 'vacant',
		textSize = 'text-sm',
		textColor = 'text-primary',
		gap = 'gap-xs',
		iconSize = 14,
		ref = $bindable(null),
		onclick,
		class: className,
		children,
		...restProps
	}: ShortcutRecorderTriggerProps = $props();

	const recorder = useShortcutRecorderContext();

	const recording = $derived(recorder.recording());
	const chord = $derived(recorder.chord());
	const blocked = $derived(recorder.disabled());
	const shortcuts = $derived(ariaShortcuts(chord));
	const name = $derived(
		label ?? (chord ? `Change shortcut ${chord.display}` : 'Record a shortcut')
	);

	function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLButtonElement }) {
		if (blocked) return;
		if (event.key === 'Escape') {
			event.preventDefault();
			recorder.cancel();
			return;
		}
		if (event.key === 'Tab') return;
		if (event.key === 'Backspace' || event.key === 'Delete') {
			event.preventDefault();
			recorder.commitEmpty();
			return;
		}
		if (event.repeat) {
			event.preventDefault();
			return;
		}
		if (!recording && (event.key === 'Enter' || event.key === ' ')) return;
		if (isModifierKey(event.key)) {
			event.preventDefault();
			recorder.begin();
			return;
		}
		event.preventDefault();
		recorder.commit(normalizeShortcut(event, recorder.platform()));
	}

	function handleClick(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		onclick?.(event);
		if (event.defaultPrevented || blocked) return;
		if (recording) recorder.cancel();
		else recorder.begin();
		ref?.focus();
	}

	function handleBlur() {
		if (recording) recorder.cancel();
	}
</script>

<button
	bind:this={ref}
	type="button"
	aria-label={name}
	aria-pressed={recording}
	aria-keyshortcuts={shortcuts || undefined}
	aria-disabled={blocked ? 'true' : undefined}
	data-slot="shortcut-recorder-trigger"
	data-state={recording ? 'recording' : undefined}
	data-size={size}
	data-shape={shape}
	data-surface={surface}
	data-text-size={textSize}
	class={[
		'bare row ycenter wfull min0 pointer focus-ring press select-none weight-500',
		size,
		shape,
		surface,
		textSize,
		textColor,
		gap,
		className
	]}
	{...restProps}
	onclick={handleClick}
	onkeydown={handleKeydown}
	onblur={handleBlur}
>
	{#if children}
		{@render children(recording)}
	{:else if recording}
		{#if chord}
			<ShortcutRecorderChord class="dim" />
		{:else}
			<span class="text-secondary">{recorder.recordingLabel()}</span>
		{/if}
	{:else if chord}
		<ShortcutRecorderChord />
	{:else}
		<Icon icon={luKeyboard} size={iconSize} />
		<span class="text-muted">{recorder.placeholder()}</span>
	{/if}
</button>
