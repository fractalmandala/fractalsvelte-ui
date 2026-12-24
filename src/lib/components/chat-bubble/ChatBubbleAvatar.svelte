<script lang="ts">
	import { Avatar } from '../avatar/index.js';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';
	import type { ChatSide } from './chat-bubble-tokens.js';
	import { useChatBubbleContext } from './context.js';

	export interface ChatBubbleAvatarProps
		extends Omit<
			HTMLAttributes<HTMLElement>,
			'class' | 'children' | 'src' | 'alt' | 'style' | 'value' | 'label' | 'open' | 'prefix' | 'onkeydown'
		> {
		src?: string;
		alt?: string;
		name?: string;
		initials?: string;
		size?: Size;
		shape?: ControlShape;
		side?: ChatSide;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		src,
		alt,
		name,
		initials,
		size = 'h-lg',
		shape = 'round',
		side,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ChatBubbleAvatarProps = $props();

	const bubble = useChatBubbleContext();
	const own = $derived((side ?? bubble.side()) === 'own');
	const label = $derived(alt ?? name ?? (own ? 'You' : 'Sender'));

	const fallback = $derived.by(() => {
		if (initials) return initials;
		if (!name) return own ? 'You' : '?';
		return name
			.trim()
			.split(/\s+/)
			.slice(0, 2)
			.map((word) => word.charAt(0).toUpperCase())
			.join('');
	});
</script>

<span
	bind:this={ref}
	class={['row ytop shrink-0', className]}
	data-slot="chat-bubble-avatar"
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else}
		<Avatar.Root {size} {shape}>
			{#if src}
				<Avatar.Image {src} alt={label} />
			{/if}
			<Avatar.Fallback>{fallback}</Avatar.Fallback>
		</Avatar.Root>
	{/if}
</span>
