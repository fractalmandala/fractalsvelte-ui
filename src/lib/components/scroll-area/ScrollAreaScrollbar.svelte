<script lang="ts">
	import {
		ScrollArea as BitsScrollArea,
		type ScrollAreaScrollbarProps as BitsScrollAreaScrollbarProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import ScrollAreaThumb from './ScrollAreaThumb.svelte';

	export interface ScrollAreaScrollbarProps extends Omit<BitsScrollAreaScrollbarProps, 'class'> {
		class?: ClassValue;
	}

	let {
		orientation,
		forceMount = false,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ScrollAreaScrollbarProps = $props();
</script>

<BitsScrollArea.Scrollbar
	{orientation}
	{forceMount}
	bind:ref
	data-slot="scroll-area-scrollbar"
	class={[
		orientation === 'horizontal' ? 'row bt-sub' : 'box bl-sub',
		'select-none touch-none pad-xs bg-panel',
		className
	]}
	{...restProps}
	{child}
>
	{#if children}
		{@render children()}
	{:else}
		<ScrollAreaThumb />
	{/if}
</BitsScrollArea.Scrollbar>
