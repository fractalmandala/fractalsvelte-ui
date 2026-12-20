<script lang="ts">
	import { Select as BitsSelect, type SelectValueProps as BitsSelectValueProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface SelectValueProps extends Omit<BitsSelectValueProps, 'class'> {
		class?: ClassValue;
	}

	let {
		placeholder,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: SelectValueProps = $props();
</script>

<BitsSelect.Value
	{placeholder}
	bind:ref
	data-slot="select-value"
	class={['min0', className]}
	{...restProps}
	{child}
	{children}
/>
