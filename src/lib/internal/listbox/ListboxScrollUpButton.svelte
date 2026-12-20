<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronUp } from '@fractaldesign/icons/lucide';
	import {
		Select as BitsListbox,
		type SelectScrollUpButtonProps as BitsListboxScrollUpButtonProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface ListboxScrollUpButtonProps
		extends Omit<BitsListboxScrollUpButtonProps, 'class'> {
		class?: ClassValue;
	}

	let {
		delay,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ListboxScrollUpButtonProps = $props();
</script>

<BitsListbox.ScrollUpButton
	{delay}
	bind:ref
	data-slot="listbox-scroll-up"
	class={['row xcenter ycenter py-xs text-muted select-none', className]}
	{...restProps}
	{child}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luChevronUp} size={14} />
	{/if}
</BitsListbox.ScrollUpButton>
