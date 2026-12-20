<script lang="ts">
	import {
		ScrollArea as BitsScrollArea,
		type ScrollAreaViewportProps as BitsScrollAreaViewportProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface ScrollAreaViewportProps extends Omit<BitsScrollAreaViewportProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ScrollAreaViewportProps = $props();
</script>

<BitsScrollArea.Viewport
	bind:ref
	data-slot="scroll-area-viewport"
	class={['full', className]}
	{...restProps}
>
	{@render children?.()}
</BitsScrollArea.Viewport>
