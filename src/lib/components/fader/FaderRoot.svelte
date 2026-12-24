<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, Orientation, Tone } from '../../tokens.js';
	import { setFaderContext } from './context.js';
	import FaderFill from './FaderFill.svelte';
	import FaderScale from './FaderScale.svelte';
	import FaderThumb from './FaderThumb.svelte';
	import FaderTrack from './FaderTrack.svelte';
	import {
		FADER_CAP_PX,
		FADER_TONE_CLASS,
		type FaderCapSize,
		type FaderChannelSize,
		type FaderPositioning
	} from './fader-tokens.js';

	export interface FaderRootProps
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
			| 'onkeydown'
			| 'onpointerdown'
			| 'onpointermove'
			| 'onpointerup'
			| 'onpointercancel'
		> {
		value?: number;
		min?: number;
		max?: number;
		step?: number;
		orientation?: Orientation;
		tone?: Tone;
		size?: FaderCapSize;
		channel?: FaderChannelSize;
		shape?: ControlShape;
		marks?: number;
		divisions?: number;
		positioning?: FaderPositioning;
		label?: string;
		disabled?: boolean;
		onValueChange?: (value: number) => void;
		onValueCommit?: (value: number) => void;
		ref?: HTMLDivElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		value = $bindable(50),
		min = 0,
		max = 100,
		step = 1,
		orientation = 'vertical',
		tone,
		size = 'h-lg',
		channel = 'h-xs',
		shape = 'curved',
		marks = 3,
		divisions = 0,
		positioning = 'contain',
		label,
		disabled = false,
		onValueChange,
		onValueCommit,
		ref = $bindable(null),
		children: customChildren,
		class: className,
		...restProps
	}: FaderRootProps = $props();

	let channelNode = $state<HTMLElement | null>(null);
	let channelLength = $state(0);
	let dragging = $state(false);

	const vertical = $derived(orientation === 'vertical');
	const span = $derived(Math.max(1e-6, max - min));
	const current = $derived(Math.min(max, Math.max(min, value)));
	const fraction = $derived((current - min) / span);
	const inset = $derived(positioning === 'exact' ? 0 : FADER_CAP_PX[size] / 2);
	const thumbFraction = $derived(
		channelLength > inset * 2
			? (inset + fraction * (channelLength - inset * 2)) / channelLength
			: fraction
	);

	function decimalsOf(amount: number): number {
		const text = String(Math.abs(amount));
		const dot = text.indexOf('.');
		return dot < 0 ? 0 : text.length - dot - 1;
	}

	function snap(raw: number): number {
		const increments = Math.round((raw - min) / step);
		const landed = min + increments * step;
		return Number(Math.min(max, Math.max(min, landed)).toFixed(decimalsOf(step)));
	}

	function applyValue(raw: number, commit: boolean): void {
		const next = snap(raw);
		if (next !== value) {
			value = next;
			onValueChange?.(value);
		}
		if (commit) onValueCommit?.(value);
	}

	function applyFraction(next: number, commit: boolean): void {
		if (disabled) return;
		applyValue(min + Math.min(1, Math.max(0, next)) * span, commit);
	}

	function fractionFromPointer(event: PointerEvent): number {
		const box = channelNode?.getBoundingClientRect();
		if (!box) return fraction;
		const travel = vertical ? box.bottom - event.clientY : event.clientX - box.left;
		const total = vertical ? box.height : box.width;
		if (total <= 0) return fraction;
		return Math.min(1, Math.max(0, (travel - inset) / Math.max(1, total - inset * 2)));
	}

	function handlePointerDown(event: PointerEvent): void {
		if (disabled || !ref || !channelNode) return;
		dragging = true;
		ref.setPointerCapture(event.pointerId);
		applyFraction(fractionFromPointer(event), false);
	}

	function handlePointerMove(event: PointerEvent): void {
		if (!dragging || disabled) return;
		applyFraction(fractionFromPointer(event), false);
	}

	function handlePointerEnd(): void {
		if (!dragging) return;
		dragging = false;
		onValueCommit?.(value);
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (disabled) return;
		const page = step * 10;
		let next: number | null = null;
		if (event.key === 'ArrowUp' || event.key === 'ArrowRight') next = current + step;
		else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') next = current - step;
		else if (event.key === 'PageUp') next = current + page;
		else if (event.key === 'PageDown') next = current - page;
		else if (event.key === 'Home') next = min;
		else if (event.key === 'End') next = max;
		if (next === null) return;
		event.preventDefault();
		applyValue(next, true);
	}

	setFaderContext({
		orientation: () => orientation,
		tone: () => tone,
		capSize: () => size,
		channelSize: () => channel,
		shape: () => shape,
		marks: () => marks,
		divisions: () => divisions,
		fraction: () => fraction,
		thumbFraction: () => thumbFraction,
		dragging: () => dragging,
		disabled: () => disabled,
		positioning: () => positioning,
		min: () => min,
		max: () => max,
		step: () => step,
		registerChannel: (node) => {
			channelNode = node;
		}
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
		vertical ? 'row' : 'box',
		'gap-sm',
		'select-none',
		'touch-none',
		'focus-ring',
		tone ? FADER_TONE_CLASS[tone] : '',
		disabled ? 'dim pointer-none' : vertical ? 'cursor-ns-resize' : 'cursor-ew-resize',
		className
	]);
</script>

<div
	bind:this={ref}
	data-slot="fader"
	role="slider"
	tabindex={disabled ? -1 : 0}
	aria-label={label}
	aria-orientation={orientation}
	aria-valuemin={min}
	aria-valuemax={max}
	aria-valuenow={current}
	aria-valuetext={String(current)}
	aria-disabled={disabled ? 'true' : undefined}
	data-state={dragging ? 'dragging' : undefined}
	class={rootClass}
	onkeydown={handleKeydown}
	onpointerdown={handlePointerDown}
	onpointermove={handlePointerMove}
	onpointerup={handlePointerEnd}
	onpointercancel={handlePointerEnd}
	{...restProps}
>
	{#if customChildren}
		{@render customChildren()}
	{:else}
		<FaderTrack>
			<FaderFill />
			<FaderThumb />
		</FaderTrack>
		{#if divisions > 0}
			<FaderScale />
		{/if}
	{/if}
</div>
