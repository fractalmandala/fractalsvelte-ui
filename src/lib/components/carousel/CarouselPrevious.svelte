<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronLeft } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';
	import { useCarouselContext } from './context.js';

	export interface CarouselPreviousProps
		extends Omit<HTMLButtonAttributes, 'class' | 'children' | 'type' | 'disabled' | 'onclick'>,
			Omit<ButtonVisualProps, 'pending' | 'class'> {
		onclick?: (event: MouseEvent & { currentTarget: HTMLButtonElement }) => void;
		ref?: HTMLButtonElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		variant = 'ghost',
		size = 'h-md',
		shape = 'mincurved',
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = false,
		onclick,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: CarouselPreviousProps = $props();

	const carousel = useCarouselContext();
	const canPrev = $derived(carousel.loop() || carousel.index() > 0);
	const classes = $derived(
		buildButtonClasses({
			iconOnly: iconOnly || !children,
			pad,
			gap,
			textColor,
			class: ['shrink-0', className]
		})
	);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));

	function handleClick(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		onclick?.(event);
		if (event.defaultPrevented || !canPrev) return;
		carousel.go(-1);
	}
</script>

<button
	bind:this={ref}
	type="button"
	data-slot="carousel-previous"
	aria-label={restProps['aria-label'] ?? 'Previous slide'}
	class={classes}
	{...attrs}
	{...restProps}
	disabled={!canPrev}
	onclick={handleClick}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luChevronLeft} size={15} />
	{/if}
</button>
