<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		resolveWidthClass,
		type Gap,
		type Shape,
		type Size,
		type Width
	} from '../../tokens.js';
	import { useSkeletonContext } from './context.js';
	import {
		skeletonFillClass,
		skeletonLineCount,
		skeletonMotionClass,
		type SkeletonFill,
		type SkeletonMotion
	} from './skeleton-tokens.js';

	export interface SkeletonTextProps extends Omit<
		HTMLAttributes<HTMLDivElement>,
		'class' | 'children'
	> {
		lines?: number;
		size?: Size;
		width?: Width;
		lastWidth?: Width;
		shape?: Shape;
		gap?: Gap;
		fill?: SkeletonFill;
		motion?: SkeletonMotion;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		lines = 3,
		size = 'h-sm',
		width = 'width-full',
		lastWidth = 'width-sm',
		shape = 'mincurved',
		gap = 'gap-xs',
		fill,
		motion,
		ref = $bindable(null),
		class: className,
		...restProps
	}: SkeletonTextProps = $props();

	const skeleton = useSkeletonContext();
	const fillClass = $derived(skeletonFillClass(fill ?? skeleton.fill()));
	const motionClass = $derived(skeletonMotionClass(motion ?? skeleton.motion()));
	const count = $derived(skeletonLineCount(lines));
	const rows = $derived.by(() => Array.from({ length: count }, (_, index) => index));
</script>

<div
	bind:this={ref}
	aria-hidden="true"
	data-slot="skeleton-text"
	class={['box', 'wfull', 'min0', gap, className]}
	{...restProps}
>
	{#each rows as index (index)}
		<div
			class={[
				size,
				index === count - 1 ? resolveWidthClass(lastWidth) : resolveWidthClass(width),
				shape,
				'overflow-hidden',
				'shrink-0',
				fillClass,
				motionClass
			]}
		></div>
	{/each}
</div>
