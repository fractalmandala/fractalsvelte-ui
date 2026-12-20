<script lang="ts">
	import {
		ScrollArea as BitsScrollArea,
		type ScrollAreaThumbProps as BitsScrollAreaThumbProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface ScrollAreaThumbProps extends Omit<BitsScrollAreaThumbProps, 'class'> {
		class?: ClassValue;
	}

	let {
		forceMount = false,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ScrollAreaThumbProps = $props();
</script>

<BitsScrollArea.Thumb
	{forceMount}
	bind:ref
	data-slot="scroll-area-thumb"
	class={['relative round bg-button dim pad-xs pointer', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsScrollArea.Thumb>
