<script lang="ts">
	import {
		ScrollArea as BitsScrollArea,
		type ScrollAreaCornerProps as BitsScrollAreaCornerProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface ScrollAreaCornerProps extends Omit<BitsScrollAreaCornerProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ScrollAreaCornerProps = $props();
</script>

<BitsScrollArea.Corner
	bind:ref
	data-slot="scroll-area-corner"
	class={['bg-panel pad-sm bt-sub bl-sub', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsScrollArea.Corner>
