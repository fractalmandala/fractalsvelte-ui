<script lang="ts">
	import { Tabs as BitsTabs, type TabsRootProps as BitsTabsRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface TabsRootProps extends Omit<BitsTabsRootProps, 'class'> {
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		value = $bindable(''),
		orientation = 'horizontal',
		gap = 'gap-md',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: TabsRootProps = $props();
</script>

<BitsTabs.Root
	bind:value
	{orientation}
	bind:ref
	data-slot="tabs"
	class={[orientation === 'vertical' ? 'row ytop' : 'box', gap, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsTabs.Root>
