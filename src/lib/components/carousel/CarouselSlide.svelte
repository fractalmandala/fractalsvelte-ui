<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { carouselSlideWidth } from './carousel-vars.js';
	import { useCarouselContext } from './context.js';

	export interface CarouselSlideProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'width' | 'label'> {
		label?: string;
		width?: ClassValue;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label,
		width,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: CarouselSlideProps = $props();

	const carousel = useCarouselContext();
	const perView = $derived(carousel.perView());
	const total = $derived(carousel.total());
	const order = $derived(carousel.position(ref));
	let sizedWidth = $state(0);

	$effect(() => {
		const node = ref;
		const views = perView;
		if (!node || views <= 1 || width !== undefined) return;
		const rail = node.parentElement;
		if (!rail) return;
		const update = () => {
			const style = getComputedStyle(rail);
			const gapPx = Number.parseFloat(style.columnGap || style.gap || '0') || 0;
			sizedWidth = Math.max(0, (rail.clientWidth - gapPx * (views - 1)) / views);
		};
		update();
		const observer = new ResizeObserver(update);
		observer.observe(rail);
		return () => observer.disconnect();
	});

	function registerSlide(node: HTMLElement) {
		const unregister = carousel.registerSlide({ node, label });
		return () => {
			unregister();
		};
	}
</script>

<div
	bind:this={ref}
	data-slot="carousel-slide"
	role="group"
	aria-roledescription="slide"
	aria-label={label ?? (order >= 0 && total > 0 ? `Slide ${order + 1} of ${total}` : 'Slide')}
	class={['min0', width ?? (perView > 1 ? undefined : 'wfull'), className]}
	{...restProps}
	{@attach registerSlide}
	{@attach carouselSlideWidth(sizedWidth)}
>
	{@render children?.()}
</div>
