<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronRight } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';
	import { useCarouselContext } from './context.js';

	export interface CarouselNextProps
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
	}: CarouselNextProps = $props();

	const carousel = useCarouselContext();
	const canNext = $derived(carousel.loop() || carousel.index() < carousel.pages() - 1);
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
		if (event.defaultPrevented || !canNext) return;
		carousel.go(1);
	}
</script>

<button
	bind:this={ref}
	type="button"
	data-slot="carousel-next"
	aria-label={restProps['aria-label'] ?? 'Next slide'}
	class={classes}
	{...attrs}
	{...restProps}
	disabled={!canNext}
	onclick={handleClick}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luChevronRight} size={15} />
	{/if}
</button>
