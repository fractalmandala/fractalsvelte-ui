<script lang="ts">
	import {
		Select as BitsListbox,
		type SelectGroupHeadingProps as BitsListboxGroupHeadingProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface ListboxGroupHeadingProps extends Omit<BitsListboxGroupHeadingProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ListboxGroupHeadingProps = $props();
</script>

<BitsListbox.GroupHeading
	bind:ref
	data-slot="listbox-group-heading"
	class={['px-sm py-xs text-xs weight-600 text-muted select-none', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsListbox.GroupHeading>
