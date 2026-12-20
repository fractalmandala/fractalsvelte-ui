<script lang="ts">
	import {
		Collapsible as BitsCollapsible,
		type CollapsibleRootProps as BitsCollapsibleRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface CollapsibleRootProps extends Omit<BitsCollapsibleRootProps, 'class'> {
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		open = $bindable(false),
		gap = '',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CollapsibleRootProps = $props();
</script>

<BitsCollapsible.Root
	bind:open
	bind:ref
	data-slot="collapsible"
	class={['box', gap, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCollapsible.Root>
