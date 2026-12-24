<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { resolveWidthClass, type Shape, type Size, type Width } from '../../tokens.js';
	import { useSkeletonContext } from './context.js';
	import {
		skeletonFillClass,
		skeletonMotionClass,
		type SkeletonFill,
		type SkeletonMotion
	} from './skeleton-tokens.js';

	export interface SkeletonBlockProps extends Omit<
		HTMLAttributes<HTMLDivElement>,
		'class' | 'children'
	> {
		size?: Size;
		width?: Width;
		shape?: Shape;
		fill?: SkeletonFill;
		motion?: SkeletonMotion;
		grow?: boolean;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		size = 'h-md',
		width = 'width-full',
		shape = 'mincurved',
		fill,
		motion,
		grow = false,
		ref = $bindable(null),
		class: className,
		...restProps
	}: SkeletonBlockProps = $props();

	const skeleton = useSkeletonContext();
	const fillClass = $derived(skeletonFillClass(fill ?? skeleton.fill()));
	const motionClass = $derived(skeletonMotionClass(motion ?? skeleton.motion()));
</script>

<div
	bind:this={ref}
	aria-hidden="true"
	data-slot="skeleton-block"
	class={[
		size,
		resolveWidthClass(width),
		shape,
		'overflow-hidden',
		fillClass,
		motionClass,
		grow ? 'grow' : 'shrink-0',
		className
	]}
	{...restProps}
></div>
