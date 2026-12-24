<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Shape, Size } from '../../tokens.js';
	import { useSkeletonContext } from './context.js';
	import {
		skeletonFillClass,
		skeletonMotionClass,
		type SkeletonFill,
		type SkeletonMotion
	} from './skeleton-tokens.js';

	export interface SkeletonAvatarProps extends Omit<
		HTMLAttributes<HTMLDivElement>,
		'class' | 'children'
	> {
		size?: Size;
		shape?: Shape;
		fill?: SkeletonFill;
		motion?: SkeletonMotion;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		size = 'h-xl',
		shape = 'round',
		fill,
		motion,
		ref = $bindable(null),
		class: className,
		...restProps
	}: SkeletonAvatarProps = $props();

	const skeleton = useSkeletonContext();
	const fillClass = $derived(skeletonFillClass(fill ?? skeleton.fill()));
	const motionClass = $derived(skeletonMotionClass(motion ?? skeleton.motion()));
</script>

<div
	bind:this={ref}
	aria-hidden="true"
	data-slot="skeleton-avatar"
	class={[size, 'square', shape, fillClass, motionClass, 'shrink-0', className]}
	{...restProps}
></div>
