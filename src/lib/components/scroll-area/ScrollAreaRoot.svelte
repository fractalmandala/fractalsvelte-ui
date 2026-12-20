<script lang="ts">
	import {
		ScrollArea as BitsScrollArea,
		type ScrollAreaRootProps as BitsScrollAreaRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface ScrollAreaRootProps extends Omit<BitsScrollAreaRootProps, 'class'> {
		class?: ClassValue;
	}

	let {
		type = 'hover',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ScrollAreaRootProps = $props();
</script>

<BitsScrollArea.Root
	{type}
	bind:ref
	data-slot="scroll-area"
	class={['relative overflow-hidden', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsScrollArea.Root>
