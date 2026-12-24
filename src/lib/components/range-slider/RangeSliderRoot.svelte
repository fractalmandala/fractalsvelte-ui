<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, Orientation, Tone } from '../../tokens.js';
	import { setRangeSliderContext, type RangeSliderIndex, type RangeSliderRange } from './context.js';
	import RangeSliderFill from './RangeSliderFill.svelte';
	import RangeSliderScale from './RangeSliderScale.svelte';
	import RangeSliderThumb from './RangeSliderThumb.svelte';
	import RangeSliderTrack from './RangeSliderTrack.svelte';
	import {
		RANGE_THUMB_PX,
		RANGE_TONE_CLASS,
		type RangeChannelSize,
		type RangePositioning,
		type RangeThumbSize
	} from './range-slider-tokens.js';

	export interface RangeSliderRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			| 'class'
			| 'children'
			| 'value'
			| 'style'
			| 'role'
			| 'tabindex'
			| 'size'
			| 'disabled'
			| 'oninput'
			| 'onchange'
			| 'onblur'
			| 'onfocus'
			| 'onkeydown'
			| 'onpointerdown'
			| 'onpointermove'
			| 'onpointerup'
			| 'onpointercancel'
		> {
		low?: number;
		high?: number;
		min?: number;
		max?: number;
		step?: number;
		orientation?: Orientation;
		tone?: Tone;
		size?: RangeThumbSize;
		channel?: RangeChannelSize;
		shape?: ControlShape;
		divisions?: number;
		gap?: number;
		allowCross?: boolean;
		positioning?: RangePositioning;
		label?: string;
		disabled?: boolean;
		onRangeChange?: (range: RangeSliderRange) => void;
		onRangeCommit?: (range: RangeSliderRange) => void;
		ref?: HTMLDivElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		low = $bindable(25),
		high = $bindable(75),
		min = 0,
		max = 100,
		step = 1,
		orientation = 'horizontal',
		tone,
		size = 'h-md',
		channel = 'h-xs',
		shape = 'curved',
		divisions = 0,
		gap = 0,
		allowCross = false,
		positioning = 'contain',
		label,
		disabled = false,
		onRangeChange,
		onRangeCommit,
		ref = $bindable(null),
		children: customChildren,
		class: className,
		...restProps
	}: RangeSliderRootProps = $props();

	let channelNode = $state<HTMLElement | null>(null);
	let channelLength = $state(0);
	let active = $state<RangeSliderIndex | null>(null);

	const vertical = $derived(orientation === 'vertical');
	const span = $derived(Math.max(1e-6, max - min));
	const inset = $derived(positioning === 'exact' ? 0 : RANGE_THUMB_PX[size] / 2);
	const lowValue = $derived(clamp(low));
	const highValue = $derived(clamp(high));

	function clamp(next: number): number {
		return Math.min(max, Math.max(min, next));
	}

	function decimalsOf(amount: number): number {
		const text = String(Math.abs(amount));
		const dot = text.indexOf('.');
		return dot < 0 ? 0 : text.length - dot - 1;
	}

	function snap(raw: number): number {
		const increments = Math.round((raw - min) / step);
		const landed = min + increments * step;
		return Number(clamp(landed).toFixed(decimalsOf(step)));
	}

	function fractionOf(value: number): number {
		const linear = (clamp(value) - min) / span;
		if (channelLength <= inset * 2) return linear;
		return (inset + linear * (channelLength - inset * 2)) / channelLength;
	}

	const lowFraction = $derived(fractionOf(lowValue));
	const highFraction = $derived(fractionOf(highValue));
	const spanFraction = $derived.by((): [number, number] => [
		Math.min(lowFraction, highFraction),
		Math.max(lowFraction, highFraction)
	]);

	function applyValue(index: RangeSliderIndex, raw: number, commit: boolean): void {
		if (disabled) return;
		const next = snap(raw);
		const before = { low, high };
		let moved = index;
		if (allowCross && index === 0 && next > high) {
			low = high;
			high = next;
			moved = 1;
		} else if (allowCross && index === 1 && next < low) {
			high = low;
			low = next;
			moved = 0;
		} else if (index === 0) {
			low = Math.min(next, Math.max(min, high - gap));
		} else {
			high = Math.max(next, Math.min(max, low + gap));
		}
		if (moved !== index) active = moved;
		if (before.low !== low || before.high !== high) {
			onRangeChange?.({ low, high });
		}
		if (commit) onRangeCommit?.({ low, high });
	}

	function fractionFromPointer(event: PointerEvent): number {
		const box = channelNode?.getBoundingClientRect();
		if (!box) return lowFraction;
		const travel = vertical ? box.bottom - event.clientY : event.clientX - box.left;
		const total = vertical ? box.height : box.width;
		if (total <= 0) return lowFraction;
		return Math.min(1, Math.max(0, (travel - inset) / Math.max(1, total - inset * 2)));
	}

	function pickIndex(event: PointerEvent): RangeSliderIndex {
		return fractionFromPointer(event) < (lowFraction + highFraction) / 2 ? 0 : 1;
	}

	function handlePointerDown(event: PointerEvent): void {
		if (disabled || !ref || !channelNode) return;
		ref.setPointerCapture(event.pointerId);
		if (active === null) active = pickIndex(event);
		const target = active;
		applyValue(target, min + fractionFromPointer(event) * span, false);
	}

	function handlePointerMove(event: PointerEvent): void {
		if (disabled || active === null) return;
		const target = active;
		applyValue(target, min + fractionFromPointer(event) * span, false);
	}

	function handlePointerEnd(): void {
		if (active === null) return;
		active = null;
		onRangeCommit?.({ low, high });
	}

	setRangeSliderContext({
		orientation: () => orientation,
		tone: () => tone,
		thumbSize: () => size,
		channelSize: () => channel,
		shape: () => shape,
		divisions: () => divisions,
		min: () => min,
		max: () => max,
		step: () => step,
		positioning: () => positioning,
		span: () => spanFraction,
		thumbFraction: (index) => (index === 0 ? lowFraction : highFraction),
		valueOf: (index) => (index === 0 ? lowValue : highValue),
		activeIndex: () => active,
		dragging: () => active !== null,
		disabled: () => disabled,
		registerChannel: (node) => {
			channelNode = node;
		},
		applyValue,
		beginDrag: (index) => {
			active = index;
		},
		endDrag: handlePointerEnd
	});

	$effect(() => {
		const node = channelNode;
		if (!node || typeof ResizeObserver === 'undefined') return;
		const measure = (): void => {
			const box = node.getBoundingClientRect();
			channelLength = vertical ? box.height : box.width;
		};
		const observer = new ResizeObserver(measure);
		observer.observe(node);
		measure();
		return () => observer.disconnect();
	});

	const rootClass = $derived([
		vertical ? 'row' : 'box wfull',
		'gap-sm',
		'select-none',
		'touch-none',
		tone ? RANGE_TONE_CLASS[tone] : '',
		disabled ? 'dim pointer-none' : vertical ? 'cursor-ns-resize' : 'cursor-ew-resize',
		className
	]);
</script>

<div
	bind:this={ref}
	data-slot="range-slider"
	role="group"
	aria-label={label}
	aria-disabled={disabled ? 'true' : undefined}
	data-state={active !== null ? 'dragging' : undefined}
	class={rootClass}
	onpointerdown={handlePointerDown}
	onpointermove={handlePointerMove}
	onpointerup={handlePointerEnd}
	onpointercancel={handlePointerEnd}
	{...restProps}
>
	{#if customChildren}
		{@render customChildren()}
	{:else}
		<RangeSliderTrack>
			<RangeSliderFill />
			<RangeSliderThumb index={0} />
			<RangeSliderThumb index={1} />
		</RangeSliderTrack>
		{#if divisions > 0}
			<RangeSliderScale />
		{/if}
	{/if}
</div>
