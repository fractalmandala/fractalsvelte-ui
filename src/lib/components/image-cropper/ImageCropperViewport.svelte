<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import type { ContainerShape, Size } from '../../tokens.js';
	import { useImageCropperContext } from './context.js';
	import { FRAMES, type CropperFrame } from './image-cropper-tokens.js';

	export interface ImageCropperViewportProps {
		frame?: CropperFrame;
		height?: Size;
		shape?: ContainerShape;
		ref?: HTMLDivElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		frame = '16-9',
		height,
		shape = 'modern',
		ref = $bindable(null),
		children,
		class: className
	}: ImageCropperViewportProps = $props();

	const cropper = useImageCropperContext();

	$effect(() => {
		cropper.registerViewport(ref);
		return () => cropper.registerViewport(null);
	});

	$effect(() => {
		const node = ref;
		if (!node) return;
		const report = (): void => {
			const rect = node.getBoundingClientRect();
			cropper.setViewportSize(rect.width, rect.height);
		};
		report();
		const observer = new ResizeObserver(report);
		observer.observe(node);
		return () => observer.disconnect();
	});
</script>

<div
	bind:this={ref}
	role="presentation"
	data-slot="image-cropper-viewport"
	data-shape={shape}
	class={[
		'relative',
		'overflow-hidden',
		'box',
		'min0',
		'bg-panel',
		'border-subtle',
		'select-none',
		'touch-none',
		height ? ['wfull', height] : FRAMES[frame],
		cropper.disabled() ? 'pointer-none dim' : cropper.panning() ? 'cursor-grabbing' : 'cursor-grab',
		className
	]}
	onpointerdown={(event) => cropper.beginDrag('pan', null, event)}
	onpointermove={(event) => cropper.moveDrag(event)}
	onpointerup={() => cropper.endDrag()}
	onpointercancel={() => cropper.endDrag()}
>
	{@render children?.()}
</div>
