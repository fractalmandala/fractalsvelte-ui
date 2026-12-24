<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Align, Gap, TextSize } from '../../tokens.js';
	import { HEADER_ROW_ALIGN_CLASS } from './header-tokens.js';

	export interface HeaderTrailingProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		gap?: Gap;
		align?: Align;
		wrap?: boolean;
		flush?: boolean;
		textSize?: TextSize;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		gap = 'gap-sm',
		align = 'center',
		wrap = false,
		flush = true,
		textSize,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: HeaderTrailingProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="header-trailing"
	class={[
		'row shrink-0 min0',
		HEADER_ROW_ALIGN_CLASS[align],
		flush ? 'push-left' : '',
		gap,
		wrap ? 'wrap' : '',
		textSize,
		className
	]}
	{...restProps}
>
	{@render children?.()}
</div>
