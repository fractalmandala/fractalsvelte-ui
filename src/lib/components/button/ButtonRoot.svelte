<script lang="ts">
	import { Button as BitsButton } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';
	import { createPendingAction } from '../../internal/pending.svelte.js';

	type BaseHTMLAttributes = Omit<
		HTMLButtonAttributes & HTMLAnchorAttributes,
		'class' | 'children' | 'href' | 'type' | 'disabled' | 'onclick'
	>;

	export interface ButtonRootProps extends BaseHTMLAttributes, ButtonVisualProps {
		href?: HTMLAnchorAttributes['href'];
		type?: HTMLButtonAttributes['type'];
		disabled?: HTMLButtonAttributes['disabled'];
		ref?: HTMLElement | null;
		onclick?: (event: MouseEvent) => unknown;
		children?: Snippet;
	}

	let {
		variant = 'primary',
		size,
		shape,
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = false,
		pending = false,
		href,
		type = 'button',
		disabled = false,
		ref = $bindable(null),
		onclick,
		class: className,
		children,
		...restProps
	}: ButtonRootProps = $props();

	const action = createPendingAction();
	const isPending = $derived(pending || action.pending);
	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize, pending: isPending }));

	function handleClick(event: MouseEvent) {
		if (disabled || isPending) {
			event.preventDefault();
			return;
		}
		action.run(onclick, event);
	}
</script>

{#snippet inner()}
	{@render children?.()}
{/snippet}

{#if href}
	<BitsButton.Root
		{href}
		{disabled}
		bind:ref
		data-slot="button"
		data-disabled={disabled ? '' : undefined}
		aria-disabled={isPending || disabled ? 'true' : undefined}
		class={classes}
		onclick={handleClick}
		{...attrs}
		{...restProps}
		children={inner}
	/>
{:else}
	<BitsButton.Root
		{type}
		{disabled}
		bind:ref
		data-slot="button"
		data-disabled={disabled ? '' : undefined}
		aria-disabled={isPending ? 'true' : undefined}
		class={classes}
		onclick={handleClick}
		{...attrs}
		{...restProps}
		children={inner}
	/>
{/if}
