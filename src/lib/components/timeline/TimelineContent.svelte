<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		defaultContainerShape,
		type ContainerShape,
		type Gap,
		type InlineSurface,
		type Pad
	} from '../../tokens.js';

	export interface TimelineContentProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		surface?: InlineSurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		surface = 'outlined',
		shape = defaultContainerShape,
		pad = 'pad-md',
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TimelineContentProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="timeline-content"
	data-surface={surface}
	data-shape={shape}
	class={['box wfull min0', surface, shape, pad, gap, className]}
	{...restProps}
>
	{@render children?.()}
</div>
