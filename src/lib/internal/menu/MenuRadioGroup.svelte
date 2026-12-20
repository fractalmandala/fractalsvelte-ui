<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuRadioGroupProps as BitsMenuRadioGroupProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface MenuRadioGroupProps extends Omit<BitsMenuRadioGroupProps, 'class'> {
		class?: ClassValue;
	}

	let {
		value = $bindable(''),
		onValueChange,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MenuRadioGroupProps = $props();
</script>

<BitsMenu.RadioGroup
	bind:value
	{onValueChange}
	bind:ref
	data-slot="menu-radio-group"
	class={['box', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsMenu.RadioGroup>
