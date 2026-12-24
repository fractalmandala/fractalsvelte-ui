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

	export interface SkeletonButtonProps extends Omit<
		HTMLAttributes<HTMLDivElement>,
		'class' | 'children'
	> {
		size?: Size;
		width?: Width;
		shape?: Shape;
		fill?: SkeletonFill;
		motion?: SkeletonMotion;
		caption?: boolean;
		icon?: boolean;
		grow?: boolean;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		size = 'h-lg',
		width = 'width-sm',
		shape = 'modern',
		fill,
		motion,
		caption = true,
		icon = false,
		grow = false,
		ref = $bindable(null),
		class: className,
		...restProps
	}: SkeletonButtonProps = $props();

	const skeleton = useSkeletonContext();
	const fillClass = $derived(skeletonFillClass(fill ?? skeleton.fill()));
	const motionClass = $derived(skeletonMotionClass(motion ?? skeleton.motion()));
</script>

<div
	bind:this={ref}
	aria-hidden="true"
	data-slot="skeleton-button"
	class={[
		size,
		resolveWidthClass(width),
		shape,
		'row',
		'ycenter',
		'gap-sm',
		'px-sm',
		'min0',
		'overflow-hidden',
		'border-subtle',
		grow ? 'grow' : 'shrink-0',
		className
	]}
	{...restProps}
>
	{#if icon}
		<div
			class={['h-sm', 'square', 'shrink-0', shape, fillClass, motionClass]}
		></div>
	{/if}
	{#if caption}
		<div class={['h-xs', 'grow', 'min0', shape, fillClass, motionClass]}></div>
	{/if}
</div>
