<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuCheckboxGroupProps as BitsMenuCheckboxGroupProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface MenuCheckboxGroupProps extends Omit<BitsMenuCheckboxGroupProps, 'class'> {
		class?: ClassValue;
	}

	let {
		value = $bindable([]),
		onValueChange,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MenuCheckboxGroupProps = $props();
</script>

<BitsMenu.CheckboxGroup
	bind:value
	{onValueChange}
	bind:ref
	data-slot="menu-checkbox-group"
	class={['box', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsMenu.CheckboxGroup>
