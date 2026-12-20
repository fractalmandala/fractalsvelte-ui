<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck, luMinus } from '@fractaldesign/icons/lucide';
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuCheckboxItemProps as BitsMenuCheckboxItemProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface MenuCheckboxItemProps extends Omit<BitsMenuCheckboxItemProps, 'class'> {
		class?: ClassValue;
	}

	let {
		checked = $bindable(false),
		indeterminate = $bindable(false),
		ref = $bindable(null),
		class: className,
		children: customChildren,
		child,
		...restProps
	}: MenuCheckboxItemProps = $props();
</script>

<BitsMenu.CheckboxItem
	bind:checked
	bind:indeterminate
	bind:ref
	data-slot="menu-checkbox-item"
	class={['row ycenter gap-sm wfull px-sm py-xs mincurved text-sm select-none pointer focus-none', className]}
	{...restProps}
	{child}
>
	{#snippet children(snippetProps)}
		<span class="row xcenter ycenter shrink-0 h-sm square" aria-hidden="true">
			{#if snippetProps.indeterminate}
				<Icon icon={luMinus} size={14} />
			{:else if snippetProps.checked}
				<Icon icon={luCheck} size={14} />
			{/if}
		</span>
		{@render customChildren?.(snippetProps)}
	{/snippet}
</BitsMenu.CheckboxItem>
