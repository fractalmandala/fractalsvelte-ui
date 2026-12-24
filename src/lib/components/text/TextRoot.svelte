<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export type TextAs = 'span' | 'p' | 'div' | 'small';
	export type TextTone =
		'default' | 'secondary' | 'muted' | 'themed' | 'info' | 'success' | 'warning' | 'danger';
	export type TextWeight =
		'weight-300' | 'weight-400' | 'weight-500' | 'weight-600' | 'weight-700' | 'weight-800';

	export interface TextRootProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		as?: TextAs;
		tone?: TextTone;
		textSize?: TextSize;
		weight?: TextWeight;
		mono?: boolean;
		truncate?: boolean;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		as = 'span',
		tone = 'default',
		textSize = 'text-md',
		weight,
		mono = false,
		truncate = false,
		textColor,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TextRootProps = $props();

	const TONES: Record<TextTone, string> = {
		default: 'text-primary',
		secondary: 'text-secondary',
		muted: 'text-muted',
		themed: 'text-theme',
		info: 'text-info',
		success: 'text-success',
		warning: 'text-warning',
		danger: 'text-danger'
	};

	const colorClass = $derived(textColor ?? TONES[tone]);
</script>

<svelte:element
	this={as}
	bind:this={ref}
	data-slot="text"
	data-tone={tone}
	data-text-size={textSize}
	class={[
		'lh16',
		colorClass,
		textSize,
		weight,
		mono ? 'font-mono' : '',
		truncate ? 'block truncate' : '',
		className
	]}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
