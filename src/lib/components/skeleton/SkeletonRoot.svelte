<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		resolveWidthClass,
		type Gap,
		type Orientation,
		type Width
	} from '../../tokens.js';
	import { setSkeletonContext } from './context.js';
	import type { SkeletonFill, SkeletonMotion } from './skeleton-tokens.js';

	export interface SkeletonRootProps extends Omit<
		HTMLAttributes<HTMLDivElement>,
		'class' | 'children'
	> {
		loading?: boolean;
		label?: string;
		orientation?: Orientation;
		gap?: Gap;
		width?: Width;
		motion?: SkeletonMotion;
		fill?: SkeletonFill;
		content?: Snippet;
		children?: Snippet;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		loading = true,
		label = 'Loading',
		orientation = 'vertical',
		gap = 'gap-sm',
		width = 'width-full',
		motion = 'pulse',
		fill = 'panel',
		content,
		children,
		ref = $bindable(null),
		class: className,
		...restProps
	}: SkeletonRootProps = $props();

	setSkeletonContext({
		motion: () => motion,
		fill: () => fill
	});
</script>

{#if loading}
	<div
		bind:this={ref}
		role="status"
		aria-busy="true"
		data-slot="skeleton"
		data-orientation={orientation}
		class={[
			orientation === 'horizontal' ? 'row' : 'box',
			'min0',
			'anim-fade-in',
			resolveWidthClass(width),
			gap,
			className
		]}
		{...restProps}
	>
		{#if label !== ''}
			<span class="sr-only">{label}</span>
		{/if}
		{@render children?.()}
	</div>
{:else}
	{@render content?.()}
{/if}
