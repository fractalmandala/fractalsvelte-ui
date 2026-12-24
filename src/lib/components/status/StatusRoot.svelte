<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		type ControlShape,
		type Size,
		type TextColor,
		type TextSize,
		type Tone
	} from '../../tokens.js';
	import StatusDot from './StatusDot.svelte';

	export interface StatusRootProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children'> {
		tone?: Tone;
		lite?: boolean;
		animated?: boolean;
		live?: boolean;
		size?: Size;
		shape?: ControlShape;
		label?: string;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		tone = 'success',
		lite = false,
		animated = false,
		live = false,
		size = 'h-sm',
		shape = 'round',
		label,
		textSize = 'text-sm',
		textColor,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: StatusRootProps = $props();
</script>

<span
	bind:this={ref}
	data-slot="status"
	data-tone={lite ? undefined : tone}
	data-size={size}
	data-shape={shape}
	data-text-size={textSize}
	role={live ? 'status' : undefined}
	class={[
		'badge',
		'inline-flex',
		'row',
		'xcenter',
		'gap-xs',
		'px-sm',
		'weight-500',
		'select-none',
		lite && 'outlined',
		textColor,
		className
	]}
	{...restProps}
>
	<StatusDot {animated} />
	{#if children}{@render children()}{:else if label}{label}{/if}
</span>
