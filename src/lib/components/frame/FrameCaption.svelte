<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { type FrameCaptionAlign } from './frame-tokens.js';

	export interface FrameCaptionProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'align' | 'title'> {
		title?: string;
		text?: string;
		align?: FrameCaptionAlign;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		title,
		text,
		align = 'xleft',
		textSize = 'text-sm',
		textColor = 'text-secondary',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FrameCaptionProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="frame-caption"
	class={['box', 'gap-xs', align, textSize, textColor, className]}
	{...restProps}
>
	{#if title}
		<span class="weight-600 text-primary" data-slot="frame-caption-title">{title}</span>
	{/if}
	{#if text}
		<span data-slot="frame-caption-text">{text}</span>
	{/if}
	{@render children?.()}
</div>
