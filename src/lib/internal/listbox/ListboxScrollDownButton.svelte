<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronDown } from '@fractaldesign/icons/lucide';
	import {
		Select as BitsListbox,
		type SelectScrollDownButtonProps as BitsListboxScrollDownButtonProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface ListboxScrollDownButtonProps
		extends Omit<BitsListboxScrollDownButtonProps, 'class'> {
		class?: ClassValue;
	}

	let {
		delay,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ListboxScrollDownButtonProps = $props();
</script>

<BitsListbox.ScrollDownButton
	{delay}
	bind:ref
	data-slot="listbox-scroll-down"
	class={['row xcenter ycenter py-xs text-muted select-none', className]}
	{...restProps}
	{child}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luChevronDown} size={14} />
	{/if}
</BitsListbox.ScrollDownButton>
