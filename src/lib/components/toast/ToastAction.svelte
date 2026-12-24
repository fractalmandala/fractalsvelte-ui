<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';
	import { getToastItemContext } from './context.js';

	export interface ToastActionProps
		extends Omit<HTMLButtonAttributes, 'class' | 'children' | 'onclick'>,
			Omit<ButtonVisualProps, 'pending'> {
		label?: string;
		keepOpen?: boolean;
		children?: Snippet;
		onclick?: () => void;
	}

	let {
		label,
		keepOpen = false,
		onclick,
		variant = 'link',
		size,
		shape,
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = false,
		type = 'button',
		class: className,
		children,
		...restProps
	}: ToastActionProps = $props();

	const itemCtx = getToastItemContext();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));

	function handleClick() {
		onclick?.();
		if (!keepOpen) itemCtx?.requestClose('action');
	}
</script>

<button
	{type}
	data-slot="toast-action"
	class={classes}
	{...attrs}
	onclick={handleClick}
	{...restProps}
>
	{#if label}<span class="truncate">{label}</span>{/if}
	{@render children?.()}
</button>
