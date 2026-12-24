<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Shape, TextSize } from '../../tokens.js';
	import { carouselVars } from './carousel-vars.js';
	import { useCarouselContext } from './context.js';

	export interface CarouselPipsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		shape?: Shape;
		textSize?: TextSize;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		shape = 'round',
		textSize = 'text-md',
		ref = $bindable(null),
		class: className,
		...restProps
	}: CarouselPipsProps = $props();

	const carousel = useCarouselContext();
	let dotEls: HTMLElement[] = [];
	let ix = $state(0);
	let iy = $state(0);
	let iw = $state(0);
	let ih = $state(0);

	const current = $derived(carousel.index());
	const pageCount = $derived(carousel.pages());
	const pageIds = $derived.by(() => Array.from({ length: pageCount }, (_, position) => position));

	function measure() {
		const host = ref;
		const dot = dotEls[current];
		if (!host || !dot) return;
		const hostBox = host.getBoundingClientRect();
		const dotBox = dot.getBoundingClientRect();
		ix = dotBox.left - hostBox.left;
		iy = dotBox.top - hostBox.top;
		iw = dotBox.width;
		ih = dotBox.height;
	}

	$effect(() => {
		void current;
		void pageCount;
		queueMicrotask(measure);
	});

	$effect(() => {
		const host = ref;
		if (!host) return;
		const observer = new ResizeObserver(() => measure());
		observer.observe(host);
		return () => observer.disconnect();
	});

	function registerDot(dotIndex: number) {
		return (node: HTMLElement) => {
			dotEls[dotIndex] = node;
			queueMicrotask(measure);
			return () => {
				delete dotEls[dotIndex];
			};
		};
	}
</script>

<div
	bind:this={ref}
	data-slot="carousel-pips"
	class={['row', 'ycenter', 'xcenter', 'gap-xs', 'relative', 'wfull', 'text-primary', textSize, className]}
	{...restProps}
>
	<div
		class={['indicator', 'carousel-pip', 'spring', 'spring-snappy', shape]}
		{@attach carouselVars({ ix, iy, iw, ih })}
		aria-hidden="true"
	></div>
	{#each pageIds as page (page)}
		<button
			type="button"
			data-slot="carousel-pip-dot"
			class={[
				'bare',
				'carousel-dot',
				'row',
				'xcenter',
				'ycenter',
				'pointer',
				'focus-ring',
				'square',
				'h-sm',
				page === current ? '' : 'text-muted'
			]}
			aria-label={`Go to slide ${page + 1}`}
			aria-current={page === current ? 'true' : undefined}
			onclick={() => carousel.setIndex(page)}
			{@attach registerDot(page)}
		>
			<span class="dot" aria-hidden="true"></span>
		</button>
	{/each}
</div>
