<script lang="ts">
	import { Tabs as BitsTabs, type TabsListProps as BitsTabsListProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface TabsListProps extends Omit<BitsTabsListProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: TabsListProps = $props();
</script>

<BitsTabs.List
	bind:ref
	data-slot="tabs-list"
	class={['inline-flex gap-sm pad-xs mincurved bg-panel border-subtle wmax shrink-0', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsTabs.List>
