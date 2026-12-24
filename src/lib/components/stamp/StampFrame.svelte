<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Pad } from '../../tokens.js';
	import {
		STAMP_RATIO_CLASS,
		STAMP_SURFACE_CLASS,
		type StampRatio,
		type StampSurface
	} from './stamp-tokens.js';

	export interface StampFrameProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		ratio?: StampRatio;
		surface?: StampSurface;
		bordered?: boolean;
		pad?: Pad;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		ratio = 'none',
		surface = 'panel',
		bordered = true,
		pad,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: StampFrameProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="stamp-frame"
	data-ratio={ratio}
	class={[
		'relative overflow-hidden',
		STAMP_RATIO_CLASS[ratio],
		STAMP_SURFACE_CLASS[surface],
		bordered ? 'border-subtle' : '',
		pad,
		className
	]}
	{...restProps}
>
	{@render children?.()}
</div>
