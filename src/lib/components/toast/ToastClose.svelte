<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luX } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';
	import { getToastItemContext } from './context.js';
	import type { TextColor } from '../../tokens.js';

	export interface ToastCloseProps
		extends Omit<HTMLButtonAttributes, 'class' | 'children' | 'onclick'>,
			Omit<ButtonVisualProps, 'pending' | 'iconOnly'> {
		label?: string;
		iconOnly?: boolean;
		textColor?: TextColor;
		children?: Snippet;
		onclick?: () => void;
	}

	let {
		label = 'Close notification',
		iconOnly = true,
		onclick,
		variant = 'ghost',
		size = 'h-sm',
		shape,
		tone,
		pad,
		gap,
		textSize,
		textColor,
		type = 'button',
		class: className,
		children,
		...restProps
	}: ToastCloseProps = $props();

	const itemCtx = getToastItemContext();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));

	function handleClick() {
		onclick?.();
		itemCtx?.requestClose('close');
	}
</script>

{#snippet fallback()}
	<Icon icon={luX} />
{/snippet}

<button
	{type}
	data-slot="toast-close"
	aria-label={label}
	class={classes}
	{...attrs}
	onclick={handleClick}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else}
		{@render fallback()}
	{/if}
</button>
