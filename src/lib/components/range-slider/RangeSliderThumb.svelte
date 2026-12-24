<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import type { ControlShape } from '../../tokens.js';
	import { useRangeSliderContext, type RangeSliderIndex } from './context.js';
	import type { RangeThumbSize } from './range-slider-tokens.js';

	export interface RangeSliderThumbProps {
		index?: RangeSliderIndex;
		size?: RangeThumbSize;
		shape?: ControlShape;
		marks?: number;
		label?: string;
		ref?: HTMLElement | null;
		children?: Snippet<[{ dragging: boolean; value: number }]>;
		class?: ClassValue;
	}

	let {
		index = 0,
		size,
		shape,
		marks,
		label,
		ref = $bindable(null),
		children: customChildren,
		class: className
	}: RangeSliderThumbProps = $props();

	const ctx = useRangeSliderContext();
	const capSize = $derived(size ?? ctx.thumbSize());
	const capShape = $derived(shape ?? ctx.shape());
	const value = $derived(ctx.valueOf(index));
	const dragging = $derived(ctx.activeIndex() === index);
	const disabled = $derived(ctx.disabled());
	const grooveCount = $derived(Math.max(0, Math.floor(marks ?? 0)));
	const grooves = $derived(Array.from({ length: grooveCount }, (_, position) => position));
	const name = $derived(label ?? (index === 0 ? 'Lower bound' : 'Upper bound'));

	function handleKeydown(event: KeyboardEvent): void {
		if (disabled) return;
		const amount = ctx.step();
		const partner = ctx.valueOf(index === 0 ? 1 : 0);
		const floor = index === 0 ? ctx.min() : partner;
		const ceiling = index === 0 ? partner : ctx.max();
		let next: number | null = null;
		if (event.key === 'ArrowUp' || event.key === 'ArrowRight') next = value + amount;
		else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') next = value - amount;
		else if (event.key === 'PageUp') next = value + amount * 10;
		else if (event.key === 'PageDown') next = value - amount * 10;
		else if (event.key === 'Home') next = floor;
		else if (event.key === 'End') next = ceiling;
		if (next === null) return;
		event.preventDefault();
		ctx.applyValue(index, next, true);
	}

	function handlePointerDown(): void {
		if (disabled) return;
		ctx.beginDrag(index);
	}
</script>

<button
	type="button"
	bind:this={ref}
	data-slot="range-slider-thumb"
	data-index={index}
	data-shape={capShape}
	data-state={dragging ? 'dragging' : undefined}
	role="slider"
	tabindex={disabled ? -1 : 0}
	aria-label={name}
	aria-orientation={ctx.orientation()}
	aria-valuemin={ctx.min()}
	aria-valuemax={ctx.max()}
	aria-valuenow={value}
	aria-valuetext={String(value)}
	aria-disabled={disabled ? 'true' : undefined}
	class={[
		'thumb',
		'block',
		'border-strong',
		'shad-sm',
		'focus-ring',
		capSize,
		capShape,
		dragging ? 'cursor-grabbing' : 'cursor-grab',
		className
	]}
	{@attach cssVars(() => ({ '--value': ctx.thumbFraction(index) }))}
	onpointerdown={handlePointerDown}
	onkeydown={handleKeydown}
>
	{#if customChildren}
		{@render customChildren({ dragging, value })}
	{:else}
		{#snippet grooveMarks()}
			{#each grooves as groove (groove)}
				<span class="block wfull bb-sub"></span>
			{/each}
		{/snippet}
		<span class="cover box ybetween pad-xs pointer-none">
			{@render grooveMarks()}
		</span>
	{/if}
</button>
