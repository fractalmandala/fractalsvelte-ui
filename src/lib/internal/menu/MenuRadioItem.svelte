<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCircle } from '@fractaldesign/icons/lucide';
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuRadioItemProps as BitsMenuRadioItemProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface MenuRadioItemProps extends Omit<BitsMenuRadioItemProps, 'class'> {
		class?: ClassValue;
	}

	let {
		value,
		ref = $bindable(null),
		class: className,
		children: customChildren,
		child,
		...restProps
	}: MenuRadioItemProps = $props();
</script>

<BitsMenu.RadioItem
	{value}
	bind:ref
	data-slot="menu-radio-item"
	class={['row ycenter gap-sm wfull px-sm py-xs mincurved text-sm select-none pointer focus-none', className]}
	{...restProps}
	{child}
>
	{#snippet children(snippetProps)}
		<span class="row xcenter ycenter shrink-0 h-sm square" aria-hidden="true">
			{#if snippetProps.checked}
				<Icon icon={luCircle} size={8} />
			{/if}
		</span>
		{@render customChildren?.(snippetProps)}
	{/snippet}
</BitsMenu.RadioItem>
