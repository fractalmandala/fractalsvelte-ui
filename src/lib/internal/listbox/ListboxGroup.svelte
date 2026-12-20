<script lang="ts">
	import {
		Select as BitsListbox,
		type SelectGroupProps as BitsListboxGroupProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface ListboxGroupProps extends Omit<BitsListboxGroupProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ListboxGroupProps = $props();
</script>

<BitsListbox.Group
	bind:ref
	data-slot="listbox-group"
	class={['box', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsListbox.Group>
