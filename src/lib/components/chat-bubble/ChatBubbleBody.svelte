<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { defaultPad, type ContainerShape, type Pad, type TextColor, type TextSize } from '../../tokens.js';
	import { chatSurfaceClass, type ChatSurface } from './chat-bubble-tokens.js';
	import { useChatBubbleContext } from './context.js';

	export interface ChatBubbleBodyProps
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
			| 'content'
		> {
		text?: string;
		surface?: ChatSurface;
		shape?: ContainerShape;
		pad?: Pad;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		text,
		surface,
		shape,
		pad,
		textSize,
		textColor,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ChatBubbleBodyProps = $props();

	const bubble = useChatBubbleContext();
	const resolvedSurface = $derived(surface ?? bubble.surface());
	const resolvedShape = $derived(
		shape ?? (bubble.tail() ? ('rect' as const) : bubble.shape())
	);
	const resolvedPad = $derived(pad ?? bubble.pad() ?? defaultPad);
	const resolvedTextSize = $derived(textSize ?? bubble.textSize());
</script>

<div
	bind:this={ref}
	data-slot="chat-bubble-body"
	data-surface={resolvedSurface}
	data-shape={resolvedShape}
	class={[
		'box wmin0 ta-l spring',
		...chatSurfaceClass(resolvedSurface),
		resolvedPad,
		resolvedShape,
		resolvedTextSize,
		textColor,
		className
	]}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else}
		<span class="lh15">{text}</span>
	{/if}
</div>
