<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronLeft, luChevronRight } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import type { Size } from '../../tokens.js';
	import { useBeforeAfterContext } from './context.js';
	import { cssSplit } from './split-var.js';

	export interface BeforeAfterHandleProps {
		label?: string;
		size?: Size;
		ref?: HTMLButtonElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		label = 'Comparison position',
		size = 'h-bs',
		ref = $bindable(null),
		children,
		class: className
	}: BeforeAfterHandleProps = $props();

	const beforeAfter = useBeforeAfterContext();
	const percent = $derived(Math.round(beforeAfter.fraction() * 100));

	function handleKeydown(event: KeyboardEvent): void {
		if (beforeAfter.disabled()) return;
		const step = beforeAfter.step();
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			beforeAfter.setFraction(percent - step);
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			beforeAfter.setFraction(percent + step);
		} else if (event.key === 'Home') {
			event.preventDefault();
			beforeAfter.setFraction(0);
		} else if (event.key === 'End') {
			event.preventDefault();
			beforeAfter.setFraction(100);
		}
	}
</script>

<button
	bind:this={ref}
	type="button"
	role="slider"
	aria-label={label}
	aria-valuemin={0}
	aria-valuemax={100}
	aria-valuenow={percent}
	aria-disabled={beforeAfter.disabled() ? 'true' : undefined}
	data-slot="before-after-handle"
	class={[
		'thumb',
		'row',
		'xcenter',
		'ycenter',
		'select-none',
		'focus-ring',
		'cursor-ew-resize',
		size,
		className
	]}
	{@attach cssSplit(beforeAfter.fraction())}
	onkeydown={handleKeydown}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luChevronLeft} size={13} />
		<Icon icon={luChevronRight} size={13} />
	{/if}
</button>
