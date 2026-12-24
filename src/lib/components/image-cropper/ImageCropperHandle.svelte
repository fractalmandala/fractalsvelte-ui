<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import type { Size } from '../../tokens.js';
	import { useImageCropperContext } from './context.js';
	import {
		CORNER_CURSORS,
		CORNER_PINS,
		type CropperCorner
	} from './image-cropper-tokens.js';

	export interface ImageCropperHandleProps {
		corner: CropperCorner;
		label?: string;
		size?: Size;
		ref?: HTMLButtonElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		corner,
		label,
		size = 'h-xs',
		ref = $bindable(null),
		children,
		class: className
	}: ImageCropperHandleProps = $props();

	const cropper = useImageCropperContext();
</script>

<button
	bind:this={ref}
	type="button"
	aria-label={label ?? `Resize crop from the ${corner} corner. Arrow keys resize, Shift+arrows move.`}
	data-slot="image-cropper-handle"
	data-corner={corner}
	class={[
		CORNER_PINS[corner],
		'square',
		'pointer-auto',
		'bg-white',
		'border-strong',
		'focus-ring',
		size,
		cropper.disabled() ? 'pointer-none dim' : CORNER_CURSORS[corner],
		className
	]}
	onpointerdown={(event) => cropper.beginDrag('resize', corner, event)}
	onkeydown={(event) => {
		const step = 0.02;
		if (event.shiftKey) {
			if (event.key === 'ArrowLeft') {
				event.preventDefault();
				cropper.nudge(-step, 0);
			} else if (event.key === 'ArrowRight') {
				event.preventDefault();
				cropper.nudge(step, 0);
			} else if (event.key === 'ArrowUp') {
				event.preventDefault();
				cropper.nudge(0, -step);
			} else if (event.key === 'ArrowDown') {
				event.preventDefault();
				cropper.nudge(0, step);
			}
			return;
		}
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			cropper.resizeBy(corner, -step, 0);
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			cropper.resizeBy(corner, step, 0);
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			cropper.resizeBy(corner, 0, -step);
		} else if (event.key === 'ArrowDown') {
			event.preventDefault();
			cropper.resizeBy(corner, 0, step);
		}
	}}
>
	{#if children}
		{@render children()}
	{/if}
</button>
