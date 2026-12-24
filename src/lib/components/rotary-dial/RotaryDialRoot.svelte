<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import type { TextSize, Tone } from '../../tokens.js';
	import { setRotaryDialContext } from './context.js';
	import RotaryDialPointer from './RotaryDialPointer.svelte';
	import RotaryDialReadout from './RotaryDialReadout.svelte';
	import RotaryDialRing from './RotaryDialRing.svelte';
	import {
		ROTARY_DIAL_DEFAULT_START_ANGLE,
		ROTARY_DIAL_DEFAULT_SWEEP,
		ROTARY_DIAL_SIZE_PX,
		ROTARY_DIAL_SIZE_TEXT,
		ROTARY_DIAL_TONE_CLASS,
		ROTARY_DIAL_VERTICAL_PIXELS,
		type RotaryDialDrag,
		type RotaryDialSize
	} from './rotary-dial-tokens.js';

	export interface RotaryDialRootProps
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
		value?: number;
		min?: number;
		max?: number;
		step?: number;
		sweep?: number;
		startAngle?: number;
		size?: RotaryDialSize | number;
		textSize?: TextSize;
		tone?: Tone;
		label?: string;
		showValue?: boolean;
		drag?: RotaryDialDrag;
		disabled?: boolean;
		formatValue?: (value: number) => string;
		onValueChange?: (value: number) => void;
		onValueCommit?: (value: number) => void;
		ref?: HTMLDivElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		value = $bindable(0),
		min = 0,
		max = 100,
		step = 1,
		sweep = ROTARY_DIAL_DEFAULT_SWEEP,
		startAngle = ROTARY_DIAL_DEFAULT_START_ANGLE,
		size = 'md',
		textSize,
		tone,
		label,
		showValue = true,
		drag = 'angle',
		disabled = false,
		formatValue = (next: number) => String(next),
		onValueChange,
		onValueCommit,
		ref = $bindable(null),
		children: customChildren,
		class: className,
		...restProps
	}: RotaryDialRootProps = $props();

	let dialNode = $state<HTMLDivElement | null>(null);
	let dragging = $state(false);
	let originY = $state(0);
	let originFraction = $state(0);

	const limitedSweep = $derived(Math.min(360, Math.max(1, sweep)));
	const span = $derived(Math.max(1e-6, max - min));
	const current = $derived(Math.min(max, Math.max(min, value)));
	const fraction = $derived((current - min) / span);
	const ringFraction = $derived((fraction * limitedSweep) / 360);
	const angle = $derived(startAngle + fraction * limitedSweep);
	const diameter = $derived(
		typeof size === 'number' ? size : ROTARY_DIAL_SIZE_PX[size]
	);
	const textClass = $derived(
		textSize ?? (typeof size === 'number' ? ROTARY_DIAL_SIZE_TEXT.md : ROTARY_DIAL_SIZE_TEXT[size])
	);

	function clamp01(amount: number): number {
		return Math.min(1, Math.max(0, amount));
	}

	function decimalsOf(amount: number): number {
		const text = String(Math.abs(amount));
		const dot = text.indexOf('.');
		return dot < 0 ? 0 : text.length - dot - 1;
	}

	function snap(raw: number): number {
		const landed = min + Math.round((raw - min) / step) * step;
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
		applyValue(min + clamp01(next) * span, commit);
	}

	function fractionFromAngle(degrees: number): number {
		const relative = ((degrees - startAngle) % 360 + 360) % 360;
		if (relative <= limitedSweep) return relative / limitedSweep;
		return relative - limitedSweep < (360 - limitedSweep) / 2 ? 1 : 0;
	}

	function fractionFromPointer(event: PointerEvent): number {
		const box = dialNode?.getBoundingClientRect();
		if (!box || box.width <= 0) return fraction;
		if (drag === 'vertical') {
			return clamp01(originFraction + (originY - event.clientY) / ROTARY_DIAL_VERTICAL_PIXELS);
		}
		const centerX = box.left + box.width / 2;
		const centerY = box.top + box.height / 2;
		const degrees = (Math.atan2(event.clientX - centerX, centerY - event.clientY) * 180) / Math.PI;
		return fractionFromAngle(degrees);
	}

	function handlePointerDown(event: PointerEvent): void {
		if (disabled || !dialNode) return;
		dragging = true;
		originY = event.clientY;
		originFraction = fraction;
		dialNode.setPointerCapture(event.pointerId);
		if (drag === 'angle') applyFraction(fractionFromPointer(event), false);
	}

	function handlePointerMove(event: PointerEvent): void {
		if (!dragging || disabled) return;
		applyFraction(fractionFromPointer(event), false);
	}

	function handlePointerEnd(event: PointerEvent): void {
		if (!dragging) return;
		dragging = false;
		if (dialNode?.hasPointerCapture(event.pointerId)) {
			dialNode.releasePointerCapture(event.pointerId);
		}
		onValueCommit?.(value);
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (disabled) return;
		const coarse = step * 10;
		let next: number | null = null;
		if (event.key === 'ArrowUp' || event.key === 'ArrowRight') next = current + step;
		else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') next = current - step;
		else if (event.key === 'PageUp') next = current + coarse;
		else if (event.key === 'PageDown') next = current - coarse;
		else if (event.key === 'Home') next = min;
		else if (event.key === 'End') next = max;
		if (next === null) return;
		event.preventDefault();
		applyValue(next, true);
	}

	setRotaryDialContext({
		tone: () => tone,
		textSize: () => textSize,
		diameter: () => diameter,
		sweep: () => limitedSweep,
		startAngle: () => startAngle,
		fraction: () => fraction,
		ringFraction: () => ringFraction,
		angle: () => angle,
		value: () => current,
		min: () => min,
		max: () => max,
		step: () => step,
		label: () => label,
		showValue: () => showValue,
		drag: () => drag,
		dragging: () => dragging,
		disabled: () => disabled,
		formatValue: (next: number) => formatValue(next)
	});

	const dialClass = $derived([
		'relative square sized round bg-input border-subtle select-none touch-none focus-ring',
		textClass,
		dragging ? 'cursor-grabbing' : drag === 'vertical' ? 'cursor-ns-resize' : 'cursor-grab',
		disabled ? 'dim pointer-none' : ''
	]);
</script>

<div
	bind:this={ref}
	data-slot="rotary-dial"
	class={['box gap-xs xcenter', tone ? ROTARY_DIAL_TONE_CLASS[tone] : '', className]}
	{...restProps}
>
	{#if label}
		<span data-slot="rotary-dial-label" class="text-sm weight-500 text-secondary">{label}</span>
	{/if}
	<div
		bind:this={dialNode}
		data-slot="rotary-dial-control"
		role="slider"
		tabindex={disabled ? -1 : 0}
		aria-label={label ?? 'Rotary dial'}
		aria-valuemin={min}
		aria-valuemax={max}
		aria-valuenow={current}
		aria-valuetext={formatValue(current)}
		aria-disabled={disabled ? 'true' : undefined}
		data-state={dragging ? 'dragging' : undefined}
		class={dialClass}
		{@attach cssVars(() => ({ '--size': `${diameter}px` }))}
		onkeydown={handleKeydown}
		onpointerdown={handlePointerDown}
		onpointermove={handlePointerMove}
		onpointerup={handlePointerEnd}
		onpointercancel={handlePointerEnd}
	>
		{#if customChildren}
			{@render customChildren()}
		{:else}
			<RotaryDialRing />
			<RotaryDialPointer />
			{#if showValue}
				<RotaryDialReadout />
			{/if}
		{/if}
	</div>
</div>
