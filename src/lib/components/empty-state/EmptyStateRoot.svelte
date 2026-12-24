<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		defaultContainerShape,
		resolveMeasureClass,
		type ContainerShape,
		type Gap,
		type InlineSurface,
		type Measure,
		type Pad
	} from '../../tokens.js';
	import { setEmptyStateContext } from './context.js';
	import {
		defaultEmptyStateOrientation,
		defaultEmptyStateSize,
		EMPTY_STATE_GAPS,
		EMPTY_STATE_PADS,
		type EmptyStateOrientation,
		type EmptyStateSize
	} from './empty-state-tokens.js';

	export interface EmptyStateRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'role' | 'aria-label' | 'oninput' | 'onchange'
		> {
		orientation?: EmptyStateOrientation;
		size?: EmptyStateSize;
		surface?: InlineSurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		measure?: Measure;
		label?: string;
		live?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		orientation = defaultEmptyStateOrientation,
		size = defaultEmptyStateSize,
		surface = 'vacant',
		shape = defaultContainerShape,
		pad,
		gap,
		measure = 'measure-md',
		label,
		live = false,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: EmptyStateRootProps = $props();

	const vertical = $derived(orientation === 'vertical');
	const innerGap = $derived(vertical ? (gap ?? EMPTY_STATE_GAPS[size]) : 'gap-md');
	const alignment = $derived(vertical ? 'xcenter ycenter ta-c' : 'ycenter ta-l');

	setEmptyStateContext({
		orientation: () => orientation,
		size: () => size,
		centered: () => vertical
	});
</script>

<div
	bind:this={ref}
	role={live ? 'status' : label ? 'group' : undefined}
	aria-label={label || undefined}
	data-slot="empty-state"
	data-orientation={orientation}
	data-size={size}
	class={[
		vertical ? 'box' : 'row wrap',
		alignment,
		innerGap,
		'wfull min0',
		pad ?? EMPTY_STATE_PADS[size],
		surface,
		shape,
		vertical ? resolveMeasureClass(measure) : '',
		className
	]}
	{...restProps}
>
	{@render children?.()}
</div>
