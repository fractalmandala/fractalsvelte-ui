<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import type { ContainerShape } from '../../tokens.js';
	import { useCanvasContext } from './context.js';
	import {
		CURSORS,
		type CanvasCursor,
		type CanvasFrame,
		FRAMES
	} from './canvas-tokens.js';

	export interface CanvasSurfaceProps {
		label?: string;
		frame?: CanvasFrame;
		cursor?: CanvasCursor;
		shape?: ContainerShape;
		ref?: HTMLCanvasElement | null;
		class?: ClassValue;
	}

	let {
		label = 'Draw here',
		frame = '16-9',
		cursor = 'crosshair',
		shape = 'modern',
		ref = $bindable(null),
		class: className
	}: CanvasSurfaceProps = $props();

	const canvas = useCanvasContext();
	let drawing = $state(false);

	$effect(() => {
		canvas.registerSurface(ref);
		return () => canvas.registerSurface(null);
	});

	$effect(() => {
		const node = ref;
		if (!node) return;
		let last = '';
		const fit = (): void => {
			const rect = node.getBoundingClientRect();
			const ratio = window.devicePixelRatio || 1;
			const key = rect.width + 'x' + rect.height + 'x' + ratio;
			if (key === last) return;
			last = key;
			node.width = Math.max(1, Math.round(rect.width * ratio));
			node.height = Math.max(1, Math.round(rect.height * ratio));
			canvas.redraw();
		};
		fit();
		const observer = new ResizeObserver(fit);
		observer.observe(node);
		return () => observer.disconnect();
	});

	function point(event: PointerEvent): { x: number; y: number } {
		const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
		return {
			x: (event.clientX - rect.left) / Math.max(1, rect.width),
			y: (event.clientY - rect.top) / Math.max(1, rect.height)
		};
	}

	function handleDown(event: PointerEvent): void {
		if (canvas.disabled()) return;
		drawing = true;
		ref?.setPointerCapture(event.pointerId);
		const { x, y } = point(event);
		canvas.beginStroke(x, y);
	}

	function handleMove(event: PointerEvent): void {
		if (!drawing) return;
		const { x, y } = point(event);
		canvas.addPoint(x, y);
	}

	function handleUp(): void {
		if (!drawing) return;
		drawing = false;
		canvas.endStroke();
	}
</script>

<canvas
	bind:this={ref}
	aria-label={label}
	data-slot="canvas-surface"
	data-shape={shape}
	class={[
		'block',
		'wfull',
		'min0',
		'select-none',
		'touch-none',
		FRAMES[frame],
		CURSORS[cursor],
		canvas.colorClass(),
		canvas.disabled() ? 'dim pointer-none' : undefined,
		className
	]}
	onpointerdown={handleDown}
	onpointermove={handleMove}
	onpointerup={handleUp}
	onpointercancel={handleUp}
></canvas>
