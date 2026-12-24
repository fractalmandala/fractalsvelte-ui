<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import type { Tone } from '../../tokens.js';
	import { setXYPadContext } from './context.js';
	import XYPadCrosshair from './XYPadCrosshair.svelte';
	import XYPadGrid from './XYPadGrid.svelte';
	import XYPadReadout from './XYPadReadout.svelte';
	import XYPadThumb from './XYPadThumb.svelte';
	import {
		clampUnit,
		snapTo,
		XYPAD_DEFAULT_STEP,
		XYPAD_SIZE_PX,
		XYPAD_TONE_CLASS,
		type XYPadSize,
		type XYPadValue,
		type XYPadYOrigin
	} from './xypad-tokens.js';

	export interface XYPadRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			| 'class'
			| 'children'
			| 'value'
			| 'style'
			| 'role'
			| 'size'
			| 'tabindex'
			| 'disabled'
			| 'oninput'
			| 'onchange'
			| 'onblur'
			| 'onkeydown'
			| 'onpointerdown'
			| 'onpointermove'
			| 'onpointerup'
			| 'onpointercancel'
		> {
		value?: XYPadValue;
		step?: number;
		divisions?: number;
		size?: XYPadSize | number;
		yOrigin?: XYPadYOrigin;
		tone?: Tone;
		label?: string;
		showValue?: boolean;
		disabled?: boolean;
		formatValue?: (value: XYPadValue) => string;
		onValueChange?: (value: XYPadValue) => void;
		onValueCommit?: (value: XYPadValue) => void;
		ref?: HTMLDivElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		value = $bindable({ x: 0.5, y: 0.5 }),
		step = XYPAD_DEFAULT_STEP,
		divisions = 0,
		size = 'md',
		yOrigin = 'bottom',
		tone,
		label,
		showValue = true,
		disabled = false,
		formatValue = (next: XYPadValue) =>
			`${Math.round(next.x * 100)}%, ${Math.round(next.y * 100)}%`,
		onValueChange,
		onValueCommit,
		ref = $bindable(null),
		children: customChildren,
		class: className,
		...restProps
	}: XYPadRootProps = $props();

	let padNode = $state<HTMLDivElement | null>(null);
	let width = $state(0);
	let height = $state(0);
	let dragging = $state(false);

	const x = $derived(clampUnit(value.x));
	const y = $derived(clampUnit(value.y));
	const sizePx = $derived(typeof size === 'number' ? size : XYPAD_SIZE_PX[size]);
	const gridDivisions = $derived(Math.max(0, Math.floor(divisions)));
	const current = $derived<XYPadValue>({ x, y });
	const pixel = $derived({
		x: x * width,
		y: (yOrigin === 'bottom' ? 1 - y : y) * height
	});

	function snapped(axes: XYPadValue): XYPadValue {
		if (!(gridDivisions > 0)) return { x: clampUnit(axes.x), y: clampUnit(axes.y) };
		const grid = 1 / gridDivisions;
		return {
			x: snapTo(Math.round(axes.x / grid) * grid, grid),
			y: snapTo(Math.round(axes.y / grid) * grid, grid)
		};
	}

	function applyValue(next: XYPadValue, commit: boolean): void {
		const landed = snapped(next);
		if (landed.x !== value.x || landed.y !== value.y) {
			value = landed;
			onValueChange?.(value);
		}
		if (commit) onValueCommit?.(value);
	}

	function valueFromPointer(event: PointerEvent): XYPadValue {
		const box = padNode?.getBoundingClientRect();
		if (!box || box.width <= 0 || box.height <= 0) return current;
		const across = clampUnit((event.clientX - box.left) / box.width);
		const down = clampUnit((event.clientY - box.top) / box.height);
		return { x: across, y: yOrigin === 'bottom' ? 1 - down : down };
	}

	function handlePointerDown(event: PointerEvent): void {
		if (disabled || !padNode) return;
		dragging = true;
		padNode.setPointerCapture(event.pointerId);
		applyValue(valueFromPointer(event), false);
	}

	function handlePointerMove(event: PointerEvent): void {
		if (!dragging || disabled) return;
		applyValue(valueFromPointer(event), false);
	}

	function handlePointerEnd(event: PointerEvent): void {
		if (!dragging) return;
		dragging = false;
		if (padNode?.hasPointerCapture(event.pointerId)) {
			padNode.releasePointerCapture(event.pointerId);
		}
		onValueCommit?.(value);
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (disabled) return;
		const coarse = step * 10;
		let amount: number | null = null;
		let axis: 'x' | 'y' | null = null;
		const target: XYPadValue | null =
			event.key === 'Home' ? { x: 0, y: 0 } : event.key === 'End' ? { x: 1, y: 1 } : null;
		if (event.key === 'ArrowRight') {
			axis = 'x';
			amount = step;
		} else if (event.key === 'ArrowLeft') {
			axis = 'x';
			amount = -step;
		} else if (event.key === 'ArrowUp') {
			axis = 'y';
			amount = step;
		} else if (event.key === 'ArrowDown') {
			axis = 'y';
			amount = -step;
		} else if (event.key === 'PageUp') {
			axis = 'y';
			amount = coarse;
		} else if (event.key === 'PageDown') {
			axis = 'y';
			amount = -coarse;
		}
		if (target) {
			event.preventDefault();
			applyValue(target, true);
			return;
		}
		if (axis === null || amount === null) return;
		event.preventDefault();
		applyValue(
			axis === 'x' ? { x: x + amount, y } : { x, y: y + amount },
			true
		);
	}

	setXYPadContext({
		tone: () => tone,
		label: () => label,
		value: () => current,
		pixel: () => pixel,
		bounds: () => ({ width, height }),
		divisions: () => gridDivisions,
		step: () => step,
		yOrigin: () => yOrigin,
		showValue: () => showValue,
		dragging: () => dragging,
		disabled: () => disabled,
		formatValue: (next: XYPadValue) => formatValue(next)
	});

	$effect(() => {
		const node = padNode;
		if (!node || typeof ResizeObserver === 'undefined') return;
		const measure = (): void => {
			const box = node.getBoundingClientRect();
			width = box.width;
			height = box.height;
		};
		const observer = new ResizeObserver(measure);
		observer.observe(node);
		measure();
		return () => observer.disconnect();
	});
</script>

<div
	bind:this={ref}
	data-slot="xypad"
	class={['box gap-xs', tone ? XYPAD_TONE_CLASS[tone] : '', className]}
	{...restProps}
>
	{#if label}
		<span data-slot="xypad-label" class="text-sm weight-500 text-secondary">{label}</span>
	{/if}
	<div
		bind:this={padNode}
		data-slot="xypad-control"
		role="slider"
		tabindex={disabled ? -1 : 0}
		aria-label={label ?? 'XY pad'}
		aria-valuemin={0}
		aria-valuemax={1}
		aria-valuenow={x}
		aria-valuetext={formatValue(current)}
		aria-disabled={disabled ? 'true' : undefined}
		data-state={dragging ? 'dragging' : undefined}
		class={[
			'relative square sized modern overflow-hidden select-none touch-none focus-ring',
			'bg-input border-subtle cursor-crosshair',
			dragging ? 'cursor-grabbing' : '',
			disabled ? 'dim pointer-none' : ''
		]}
		{@attach cssVars(() => ({ '--size': `${sizePx}px` }))}
		onkeydown={handleKeydown}
		onpointerdown={handlePointerDown}
		onpointermove={handlePointerMove}
		onpointerup={handlePointerEnd}
		onpointercancel={handlePointerEnd}
	>
		{#if customChildren}
			{@render customChildren()}
		{:else}
			{#if gridDivisions > 0}
				<XYPadGrid />
			{/if}
			<XYPadCrosshair />
			<XYPadThumb />
		{/if}
	</div>
	{#if showValue}
		<XYPadReadout />
	{/if}
</div>
