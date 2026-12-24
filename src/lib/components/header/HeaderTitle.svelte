<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Align, TextColor, TextSize } from '../../tokens.js';
	import {
		HEADER_TAGS,
		HEADER_TEXT_ALIGN_CLASS,
		HEADER_WEIGHT_CLASS,
		type HeaderLevel,
		type HeaderWeight
	} from './header-tokens.js';

	export interface HeaderTitleProps
		extends Omit<HTMLAttributes<HTMLHeadingElement>, 'class' | 'children'> {
		level?: HeaderLevel;
		text?: string;
		align?: Align;
		weight?: HeaderWeight;
		textSize?: TextSize;
		textColor?: TextColor;
		truncate?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		level = 2,
		text,
		align = 'start',
		weight = 'semibold',
		textSize = 'text-bs',
		textColor = 'text-primary',
		truncate = true,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: HeaderTitleProps = $props();

	const tag = $derived(HEADER_TAGS[level]);
</script>

<svelte:element
	this={tag}
	bind:this={ref}
	data-slot="header-title"
	data-level={level}
	class={[
		'grow min0 lh11',
		HEADER_TEXT_ALIGN_CLASS[align],
		HEADER_WEIGHT_CLASS[weight],
		textSize,
		textColor,
		truncate ? 'truncate' : '',
		className
	]}
	{...restProps}
>
	{#if children}{@render children?.()}{:else}{text ?? ''}{/if}
</svelte:element>
