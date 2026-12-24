<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useChatBubbleContext } from './context.js';

	export interface ChatBubbleNameProps
		extends Omit<
			HTMLAttributes<HTMLSpanElement>,
			'class' | 'children' | 'style' | 'value' | 'label' | 'icon' | 'open' | 'prefix' | 'onkeydown'
		> {
		name?: string;
		textSize?: TextSize;
		textColor?: TextColor;
		truncate?: boolean;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		name,
		textSize = 'text-xs',
		textColor = 'text-secondary',
		truncate = true,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ChatBubbleNameProps = $props();

	const bubble = useChatBubbleContext();
	const own = $derived(bubble.side() === 'own');
</script>

<span
	bind:this={ref}
	data-slot="chat-bubble-name"
	data-side={bubble.side()}
	class={[
		'row ycenter gap-xs',
		own ? 'xright' : 'xleft',
		truncate ? 'truncate' : 'wfull',
		textSize,
		textColor,
		className
	]}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else}
		{name}
	{/if}
</span>
