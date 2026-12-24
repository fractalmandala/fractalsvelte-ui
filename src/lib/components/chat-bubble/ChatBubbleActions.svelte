<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';
	import { useChatBubbleContext } from './context.js';

	export interface ChatBubbleActionsProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'style' | 'value' | 'label' | 'icon' | 'open' | 'prefix' | 'onkeydown'
		> {
		gap?: Gap;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		gap = 'gap-xs',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ChatBubbleActionsProps = $props();

	const bubble = useChatBubbleContext();
	const own = $derived(bubble.side() === 'own');
</script>

<div
	bind:this={ref}
	data-slot="chat-bubble-actions"
	data-side={bubble.side()}
	role="group"
	aria-label="Message actions"
	class={['row ycenter', gap, own ? 'xright' : 'xleft', className]}
	{...restProps}
>
	{#if children}
		{@render children()}
	{/if}
</div>
