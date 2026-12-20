<script lang="ts">
	import {
		Select as BitsListbox,
		type SelectViewportProps as BitsListboxViewportProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface ListboxViewportProps extends Omit<BitsListboxViewportProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ListboxViewportProps = $props();
</script>

<BitsListbox.Viewport
	bind:ref
	data-slot="listbox-viewport"
	class={['box scroll-menu', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsListbox.Viewport>
