<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		defaultContainerShape,
		type ContainerShape,
		type InlineSurface,
		type Pad
	} from '../../tokens.js';
	import { FRAME_RATIO_CLASSES, type FrameRatio } from './frame-tokens.js';

	export interface FrameRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		ratio?: FrameRatio | null;
		surface?: InlineSurface;
		shape?: ContainerShape;
		pad?: Pad;
		clip?: boolean;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		ratio = null,
		surface = 'elevated',
		shape = defaultContainerShape,
		pad = 'pad-none',
		clip = true,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FrameRootProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="frame"
	data-ratio={ratio ?? 'free'}
	class={[
		'box',
		'min0',
		ratio ? FRAME_RATIO_CLASSES[ratio] : 'relative',
		clip && !ratio ? 'overflow-hidden' : '',
		surface,
		shape,
		pad,
		className
	]}
	{...restProps}
>
	{@render children?.()}
</div>
