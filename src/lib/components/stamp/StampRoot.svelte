<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { TONE_TEXT_CLASS } from '../../internal/tone-classes.js';
	import type { Shape, Size, TextSize, Tone } from '../../tokens.js';
	import {
		STAMP_POSITION_CLASS,
		STAMP_SOLID_BG_CLASS,
		STAMP_SOLID_TEXT_CLASS,
		STAMP_VARIANT_BORDER,
		STAMP_VARIANT_FILL,
		type StampPosition,
		type StampVariant
	} from './stamp-tokens.js';

	export interface StampRootProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children'> {
		text?: string;
		variant?: StampVariant;
		tone?: Tone;
		size?: Size;
		shape?: Shape;
		position?: StampPosition;
		square?: boolean;
		dot?: boolean;
		textSize?: TextSize;
		label?: string;
		icon?: Snippet;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		text,
		variant = 'solid',
		tone = 'neutral',
		size = 'h-lg',
		shape = 'curved',
		position = 'inline',
		square,
		dot = false,
		textSize = 'text-xs',
		label,
		icon,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: StampRootProps = $props();

	const hasBody = $derived(Boolean(text) || children !== undefined);
	const isSquare = $derived(square ?? !hasBody);
	const fillClass = $derived(
		variant === 'solid' ? STAMP_SOLID_BG_CLASS[tone] : STAMP_VARIANT_FILL[variant]
	);
	const borderClass = $derived(variant === 'solid' ? '' : STAMP_VARIANT_BORDER[variant]);
	const inkClass = $derived(
		variant === 'solid' ? STAMP_SOLID_TEXT_CLASS[tone] : TONE_TEXT_CLASS[tone]
	);
</script>

<span
	bind:this={ref}
	data-slot="stamp"
	data-variant={variant}
	data-tone={tone}
	data-position={position}
	class={[
		'inline-flex row xcenter ycenter gap-xs select-none shrink-0 lh11',
		fillClass,
		borderClass,
		inkClass,
		position === 'inline' ? '' : STAMP_POSITION_CLASS[position],
		isSquare ? 'square' : 'px-sm',
		size,
		shape,
		textSize,
		className
	]}
	{...restProps}
>
	{#if label && !hasBody}
		<span class="sr-only">{label}</span>
	{/if}
	{#if dot}
		<span class="dot" aria-hidden="true"></span>
	{/if}
	{#if icon}
		<span class="row ycenter shrink-0">{@render icon()}</span>
	{/if}
	{#if children}
		{@render children?.()}
	{:else if text}
		<span class="truncate">{text}</span>
	{/if}
</span>
