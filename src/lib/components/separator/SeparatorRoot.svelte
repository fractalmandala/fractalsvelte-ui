<script lang="ts">
	import {
		Separator as BitsSeparator,
		type SeparatorRootProps as BitsSeparatorRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Size } from '../../tokens.js';

	export interface SeparatorRootProps extends Omit<BitsSeparatorRootProps, 'class'> {
		size?: Size;
		class?: ClassValue;
	}

	let {
		orientation = 'horizontal',
		decorative = false,
		size = 'h-md',
		ref = $bindable(null),
		class: className,
		child,
		children,
		...restProps
	}: SeparatorRootProps = $props();
</script>

<BitsSeparator.Root
	bind:ref
	{orientation}
	{decorative}
	data-slot="separator"
	data-size={orientation === 'vertical' ? size : undefined}
	class={[
		orientation === 'vertical'
			? 'inline-block bl shrink-0'
			: 'block wfull bt shrink-0',
		className
	]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsSeparator.Root>
