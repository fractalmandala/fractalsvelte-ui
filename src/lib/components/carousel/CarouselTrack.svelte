<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { defaultGap, type Gap } from '../../tokens.js';
	import { useCarouselContext } from './context.js';

	export interface CarouselTrackProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'draggable' | 'onscroll' | 'onpointerdown'
		> {
		draggable?: boolean;
		gap?: Gap;
		onscroll?: HTMLAttributes<HTMLDivElement>['onscroll'];
		onpointerdown?: HTMLAttributes<HTMLDivElement>['onpointerdown'];
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		draggable = true,
		gap = defaultGap,
		onscroll,
		onpointerdown,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: CarouselTrackProps = $props();

	const carousel = useCarouselContext();
	let dragging = $state(false);

	function handleScroll(event: UIEvent & { currentTarget: HTMLDivElement }) {
		onscroll?.(event);
		if (event.defaultPrevented) return;
		carousel.syncFromScroll(event.currentTarget.scrollLeft);
	}

	function handlePointerDown(event: PointerEvent & { currentTarget: HTMLDivElement }) {
		onpointerdown?.(event);
		if (event.defaultPrevented || !draggable || event.button !== 0) return;
		const rail = event.currentTarget;
		const startX = event.clientX;
		const startScroll = rail.scrollLeft;
		let moved = false;
		let lastX = startX;
		let lastT = event.timeStamp;
		let velocity = 0;

		const onMove = (moveEvent: PointerEvent) => {
			const dx = moveEvent.clientX - startX;
			if (!moved && Math.abs(dx) < 6) return;
			if (!moved) {
				moved = true;
				dragging = true;
				carousel.setDragging(true);
			}
			rail.scrollLeft = startScroll - dx;
			const dt = moveEvent.timeStamp - lastT;
			if (dt > 0) velocity = (moveEvent.clientX - lastX) / dt;
			lastX = moveEvent.clientX;
			lastT = moveEvent.timeStamp;
		};

		const onUp = (upEvent: PointerEvent) => {
			rail.removeEventListener('pointermove', onMove);
			rail.removeEventListener('pointerup', onUp);
			rail.removeEventListener('pointercancel', onUp);
			if (rail.hasPointerCapture(upEvent.pointerId)) rail.releasePointerCapture(upEvent.pointerId);
			dragging = false;
			carousel.setDragging(false);
			if (!moved) return;
			carousel.finishDrag(rail.scrollLeft, velocity);
		};

		rail.addEventListener('pointermove', onMove);
		rail.addEventListener('pointerup', onUp);
		rail.addEventListener('pointercancel', onUp);
		rail.setPointerCapture(event.pointerId);
	}

	function attachTrack(node: HTMLElement) {
		carousel.registerTrack(node);
		return () => {
			carousel.registerTrack(null);
		};
	}
</script>

<div
	bind:this={ref}
	data-slot="carousel-track"
	role="group"
	aria-label="Slides"
	class={[
		'reel',
		'carousel-track',
		'wfull',
		'min0',
		gap,
		draggable ? 'is-draggable' : '',
		dragging ? 'is-dragging' : '',
		className
	]}
	{...restProps}
	onscroll={handleScroll}
	onpointerdown={handlePointerDown}
	{@attach attachTrack}
>
	{@render children?.()}
</div>
