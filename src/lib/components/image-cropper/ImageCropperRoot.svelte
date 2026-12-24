<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { setImageCropperContext } from './context.js';
	import {
		ASPECT_RATIOS,
		type CropperAspect,
		type CropperBox,
		type CropperCorner,
		type CropperCrop,
		type CropperRotate
	} from './image-cropper-tokens.js';

	export interface ImageCropperRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		crop?: CropperCrop;
		aspect?: CropperAspect;
		zoom?: number;
		zoomMin?: number;
		zoomMax?: number;
		rotate?: CropperRotate;
		grid?: boolean;
		scrim?: boolean;
		minSize?: number;
		disabled?: boolean;
		ref?: HTMLDivElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		crop = $bindable(),
		aspect = 'free',
		zoom = $bindable(1),
		zoomMin = 1,
		zoomMax = 4,
		rotate = $bindable(0),
		grid = false,
		scrim = true,
		minSize = 0.05,
		disabled = false,
		ref = $bindable(null),
		children,
		class: className,
		...restProps
	}: ImageCropperRootProps = $props();

	let vw = $state(0);
	let vh = $state(0);
	let imageRatio = $state(0);
	let pan = $state({ x: 0, y: 0 });
	let drag: {
		mode: 'pan' | 'move' | 'resize';
		corner: CropperCorner | null;
		sx: number;
		sy: number;
		crop: CropperCrop;
		pan: { x: number; y: number };
	} | null = $state(null);
	let viewportNode: HTMLDivElement | null = null;

	function clampNum(n: number, lo: number, hi: number): number {
		return Math.max(lo, Math.min(hi, n));
	}

	const targetAspect = $derived(ASPECT_RATIOS[aspect]);
	const swapped = $derived(rotate === 90 || rotate === 270);
	const boxRatio = $derived(swapped ? 1 / (imageRatio || 1) : imageRatio || 1);
	const zoomValue = $derived(clampNum(zoom, Math.min(zoomMin, zoomMax), Math.max(zoomMin, zoomMax)));
	const display = $derived.by(() => {
		if (!vw || !vh) return { w: 0, h: 0 };
		const w = Math.min(vw, vh * boxRatio);
		return { w, h: w / boxRatio };
	});
	const fit = $derived({ w: display.w * zoomValue, h: display.h * zoomValue });
	const limits = $derived({
		x: Math.max(0, (fit.w - vw) / 2),
		y: Math.max(0, (fit.h - vh) / 2)
	});
	const offset = $derived({
		x: clampNum(pan.x, -limits.x, limits.x),
		y: clampNum(pan.y, -limits.y, limits.y)
	});
	const imageBox = $derived<CropperBox>({
		x: (vw - fit.w) / 2 + offset.x,
		y: (vh - fit.h) / 2 + offset.y,
		width: fit.w,
		height: fit.h
	});
	const imgBox = $derived<CropperBox>(
		swapped
			? {
					x: (fit.w - fit.h) / 2,
					y: (fit.h - fit.w) / 2,
					width: fit.h,
					height: fit.w
				}
			: { x: 0, y: 0, width: fit.w, height: fit.h }
	);

	function normalize(next: CropperCrop): CropperCrop {
		let width = clampNum(next.width, minSize, 1);
		let height: number;
		if (targetAspect) {
			width = clampNum(width, minSize, Math.min(1, targetAspect / boxRatio));
			height = (width * boxRatio) / targetAspect;
		} else {
			height = clampNum(next.height, minSize, 1);
		}
		return {
			x: clampNum(next.x, 0, Math.max(0, 1 - width)),
			y: clampNum(next.y, 0, Math.max(0, 1 - height)),
			width,
			height
		};
	}

	const cropNorm = $derived(
		normalize(crop ?? { x: 0.1, y: 0.1, width: 0.8, height: 0.8 })
	);
	const selectionBox = $derived<CropperBox>({
		x: imageBox.x + cropNorm.x * imageBox.width,
		y: imageBox.y + cropNorm.y * imageBox.height,
		width: cropNorm.width * imageBox.width,
		height: cropNorm.height * imageBox.height
	});

	function bands(): CropperBox[] {
		const s = selectionBox;
		const ext = vw + vh + 2000;
		return [
			{ x: -ext, y: -ext, width: s.width + 2 * ext, height: ext },
			{ x: -ext, y: s.height, width: s.width + 2 * ext, height: ext },
			{ x: -ext, y: 0, width: ext, height: s.height },
			{ x: s.width, y: 0, width: ext, height: s.height }
		];
	}

	function lines(): CropperBox[] {
		const s = selectionBox;
		return [
			{ x: s.width / 3, y: 0, width: 1, height: s.height },
			{ x: (2 * s.width) / 3, y: 0, width: 1, height: s.height },
			{ x: 0, y: s.height / 3, width: s.width, height: 1 },
			{ x: 0, y: (2 * s.height) / 3, width: s.width, height: 1 }
		];
	}

	function resizeCrop(
		corner: CropperCorner,
		start: CropperCrop,
		fx: number,
		fy: number
	): CropperCrop {
		const right = start.x + start.width;
		const bottom = start.y + start.height;
		const moveLeft = corner === 'top-left' || corner === 'bottom-left';
		const moveTop = corner === 'top-left' || corner === 'top-right';
		let width = Math.max(minSize, moveLeft ? right - (start.x + fx) : start.width + fx);
		let height = Math.max(minSize, moveTop ? bottom - (start.y + fy) : start.height + fy);
		if (targetAspect) {
			const maxWidth = Math.min(
				moveLeft ? right : 1 - start.x,
				Math.min(1, targetAspect / boxRatio)
			);
			width = Math.min(Math.max(width, minSize), Math.max(minSize, maxWidth));
			height = (width * boxRatio) / targetAspect;
		} else {
			width = Math.min(width, moveLeft ? right : 1 - start.x);
			height = Math.min(height, moveTop ? bottom : 1 - start.y);
		}
		return {
			x: moveLeft ? Math.max(0, right - width) : start.x,
			y: moveTop ? Math.max(0, bottom - height) : start.y,
			width,
			height
		};
	}

	function beginDrag(mode: 'pan' | 'move' | 'resize', corner: CropperCorner | null, event: PointerEvent): void {
		if (disabled || drag) return;
		viewportNode?.setPointerCapture(event.pointerId);
		drag = { mode, corner, sx: event.clientX, sy: event.clientY, crop: cropNorm, pan: offset };
		event.preventDefault();
	}

	function moveDrag(event: PointerEvent): void {
		if (!drag) return;
		const dx = event.clientX - drag.sx;
		const dy = event.clientY - drag.sy;
		if (drag.mode === 'pan') {
			pan = { x: drag.pan.x + dx, y: drag.pan.y + dy };
			return;
		}
		if (drag.mode === 'move') {
			crop = normalize({
				...drag.crop,
				x: drag.crop.x + dx / (imageBox.width || 1),
				y: drag.crop.y + dy / (imageBox.height || 1)
			});
			return;
		}
		if (drag.corner) {
			crop = resizeCrop(
				drag.corner,
				drag.crop,
				dx / (imageBox.width || 1),
				dy / (imageBox.height || 1)
			);
		}
	}

	function endDrag(): void {
		drag = null;
	}

	function nudge(dx: number, dy: number): void {
		if (disabled) return;
		crop = normalize({ ...cropNorm, x: cropNorm.x + dx, y: cropNorm.y + dy });
	}

	function resizeBy(corner: CropperCorner, dx: number, dy: number): void {
		if (disabled) return;
		crop = resizeCrop(corner, cropNorm, dx, dy);
	}

	$effect(() => {
		const current = crop;
		const next = normalize(current ?? { x: 0.1, y: 0.1, width: 0.8, height: 0.8 });
		if (
			!current ||
			next.x !== current.x ||
			next.y !== current.y ||
			next.width !== current.width ||
			next.height !== current.height
		) {
			crop = next;
		}
	});

	setImageCropperContext({
		disabled: () => disabled,
		grid: () => grid,
		scrim: () => scrim,
		rotate: () => rotate,
		zoom: () => zoomValue,
		imageBox: () => imageBox,
		imgBox: () => imgBox,
		selectionBox: () => selectionBox,
		bands,
		lines,
		panning: () => drag?.mode === 'pan',
		registerViewport: (node) => {
			viewportNode = node;
		},
		setViewportSize: (width, height) => {
			vw = Math.round(width);
			vh = Math.round(height);
		},
		setImageRatio: (ratio) => {
			if (ratio > 0) imageRatio = ratio;
		},
		beginDrag,
		moveDrag,
		endDrag,
		nudge,
		resizeBy
	});
</script>

<div
	bind:this={ref}
	data-slot="image-cropper"
	class={['box', 'min0', className]}
	{...restProps}
>
	{@render children?.()}
</div>
