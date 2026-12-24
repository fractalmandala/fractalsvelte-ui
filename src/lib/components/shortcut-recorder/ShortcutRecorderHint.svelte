<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useShortcutRecorderContext } from './context.js';
	import {
		HINT_TONE_TEXT,
		type ShortcutHintTone
	} from './shortcut-recorder-tokens.js';

	export interface ShortcutRecorderHintProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		tone?: ShortcutHintTone;
		textSize?: TextSize;
		textColor?: TextColor;
		live?: boolean;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet<[string, ShortcutHintTone]>;
	}

	let {
		tone,
		textSize = 'text-xs',
		textColor,
		live = true,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ShortcutRecorderHintProps = $props();

	const recorder = useShortcutRecorderContext();

	const activeTone = $derived<ShortcutHintTone>(tone ?? recorder.tone());
	const message = $derived(recorder.message());
	const ink = $derived(textColor ?? HINT_TONE_TEXT[activeTone]);
</script>

<div
	bind:this={ref}
	aria-live={live ? 'polite' : undefined}
	data-slot="shortcut-recorder-hint"
	data-tone={activeTone}
	class={['text-secondary', 'min0', 'ta-l', textSize, ink, className]}
	{...restProps}
>
	{#if children}
		{@render children(message, activeTone)}
	{:else}
		{message}
	{/if}
</div>
