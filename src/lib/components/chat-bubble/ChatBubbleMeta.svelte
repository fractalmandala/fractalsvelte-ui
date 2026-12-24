<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { CHAT_STATUS_ICON, CHAT_STATUS_LABEL, type ChatStatus } from './chat-bubble-tokens.js';
	import { useChatBubbleContext } from './context.js';

	export interface ChatBubbleMetaProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			| 'class'
			| 'children'
			| 'style'
			| 'value'
			| 'label'
			| 'icon'
			| 'open'
			| 'prefix'
			| 'onkeydown'
			| 'datetime'
		> {
		time?: string;
		datetime?: string;
		status?: ChatStatus;
		statusIcon?: boolean;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		time,
		datetime,
		status,
		statusIcon = true,
		textSize = 'text-xs',
		textColor = 'text-muted',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ChatBubbleMetaProps = $props();

	const bubble = useChatBubbleContext();
	const own = $derived(bubble.side() === 'own');
	const read = $derived(status === 'read');
</script>

<div
	bind:this={ref}
	data-slot="chat-bubble-meta"
	data-side={bubble.side()}
	data-status={status}
	class={[
		'row ycenter gap-xs',
		own ? 'xright' : 'xleft',
		textSize,
		read ? 'text-theme' : textColor,
		className
	]}
	{...restProps}
>
	{#if time}
		<time class="tabular-nums" datetime={datetime}>{time}</time>
	{/if}
	{#if status}
		<span class="row ycenter shrink-0" data-status-icon={status}>
			{#if statusIcon}
				<Icon icon={CHAT_STATUS_ICON[status]} size={12} />
			{/if}
			<span class="sr-only">{CHAT_STATUS_LABEL[status]}</span>
		</span>
	{/if}
	{#if children}
		{@render children()}
	{/if}
</div>
