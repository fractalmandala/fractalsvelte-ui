<script lang="ts">
	import { untrack } from 'svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { setCarouselContext } from './context.js';
	import type { CarouselSlideMeta } from './context.js';

	export interface CarouselRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'onkeydown' | 'label' | 'width'
		> {
		index?: number;
		onIndexChange?: (index: number) => void;
		onkeydown?: HTMLAttributes<HTMLDivElement>['onkeydown'];
		loop?: boolean;
		autoplay?: boolean | number;
		perView?: number;
		label?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		index = $bindable(0),
		onIndexChange,
		onkeydown,
		loop = false,
		autoplay = false,
		perView = 1,
		label = 'Carousel',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: CarouselRootProps = $props();

	let slides = $state<CarouselSlideMeta[]>([]);
	let track = $state<HTMLElement | null>(null);
	let dragging = $state(false);
	let hovered = $state(false);
	let focused = $state(false);
	let notice = $state('');

	const total = $derived(slides.length);
	const views = $derived(slidesPerView());
	const pages = $derived(Math.max(1, total - views + 1));
	const safeIndex = $derived(total === 0 ? 0 : Math.min(Math.max(0, index), pages - 1));
	const interval = $derived(typeof autoplay === 'number' ? Math.max(100, autoplay) : 5000);
	const paused = $derived(!autoplay || hovered || focused || dragging || prefersReduced());

	function prefersReduced(): boolean {
		return (
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		);
	}

	function slidesPerView(): number {
		const raw = Math.floor(perView);
		if (!(raw > 1)) return 1;
		return total === 0 ? 1 : Math.min(raw, total);
	}

	function trackGapPx(node: HTMLElement): number {
		const style = getComputedStyle(node);
		return Number.parseFloat(style.columnGap || style.gap || '0') || 0;
	}

	function step(): number {
		if (!track || total === 0) return 0;
		const slide = slides[0]?.node;
		const gapPx = trackGapPx(track);
		if (!slide) return track.clientWidth;
		return slide.getBoundingClientRect().width + gapPx;
	}

	function registerSlide(meta: CarouselSlideMeta): () => void {
		untrack(() => {
			slides = [...slides, meta];
		});
		return () => {
			untrack(() => {
				slides = slides.filter((item) => item.node !== meta.node);
			});
		};
	}

	function position(node: HTMLElement | null): number {
		if (!node) return -1;
		return slides.findIndex((item) => item.node === node);
	}

	function announce(message: string) {
		notice = notice === message ? `${message} ` : message;
	}

	function setIndex(next: number) {
		if (total === 0) return;
		let target = next;
		if (loop) target = ((next % pages) + pages) % pages;
		else target = Math.min(Math.max(0, next), pages - 1);
		index = target;
		onIndexChange?.(target);
		if (track) {
			track.scrollTo({
				left: target * step(),
				behavior: prefersReduced() ? 'auto' : 'smooth'
			});
		}
	}

	function go(delta: number) {
		setIndex(safeIndex + delta);
	}

	function syncFromScroll(scrollLeft: number) {
		if (dragging) return;
		const width = step();
		if (width <= 0) return;
		const next = Math.round(scrollLeft / width);
		if (next !== index && next >= 0 && next < pages) {
			index = next;
			onIndexChange?.(next);
		}
	}

	function finishDrag(scrollLeft: number, velocity: number) {
		const width = step();
		let target = width > 0 ? scrollLeft / width : safeIndex;
		if (!prefersReduced() && Math.abs(velocity) > 0.2) {
			target -= (velocity * 180) / width;
		}
		setIndex(Math.round(target));
	}

	setCarouselContext({
		registerSlide,
		registerTrack: (node) => {
			track = node;
		},
		setDragging: (next) => {
			dragging = next;
		},
		syncFromScroll,
		finishDrag,
		setIndex,
		go,
		index: () => safeIndex,
		pages: () => pages,
		total: () => total,
		perView: () => views,
		loop: () => loop,
		position
	});

	$effect(() => {
		if (paused) return;
		const timer = setInterval(() => setIndex(safeIndex + 1), interval);
		return () => clearInterval(timer);
	});

	$effect(() => {
		const message = `${slides[safeIndex]?.label ?? `Slide ${safeIndex + 1}`}, slide ${safeIndex + 1} of ${pages}`;
		untrack(() => announce(message));
	});

	function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLDivElement }) {
		onkeydown?.(event);
		if (event.defaultPrevented) return;
		const target = event.target as HTMLElement | null;
		if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			go(-1);
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			go(1);
		} else if (event.key === 'Home') {
			event.preventDefault();
			setIndex(0);
		} else if (event.key === 'End') {
			event.preventDefault();
			setIndex(pages - 1);
		}
	}
</script>

<div
	bind:this={ref}
	data-slot="carousel-root"
	role="region"
	aria-roledescription="carousel"
	aria-label={label}
	class={['box', 'gap-sm', 'wfull', 'min0', className]}
	{...restProps}
	onkeydown={handleKeydown}
	onpointerenter={() => (hovered = true)}
	onpointerleave={() => (hovered = false)}
	onfocusin={() => (focused = true)}
	onfocusout={(event) => {
		const host = event.currentTarget as HTMLElement | null;
		if (host && !host.contains(event.relatedTarget as Node | null)) focused = false;
	}}
>
	{@render children?.()}
	<div class="sr-only" aria-live="polite" aria-atomic="true">{notice}</div>
</div>
