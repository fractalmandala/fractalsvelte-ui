<script lang="ts">
	import { Tabs as BitsTabs, type TabsContentProps as BitsTabsContentProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Pad } from '../../tokens.js';

	export interface TabsContentProps extends Omit<BitsTabsContentProps, 'class'> {
		pad?: Pad;
		class?: ClassValue;
	}

	let {
		pad = 'pad-md',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: TabsContentProps = $props();
</script>

<BitsTabs.Content
	bind:ref
	data-slot="tabs-content"
	class={['box gap-sm min0 focus-ring', pad, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsTabs.Content>
