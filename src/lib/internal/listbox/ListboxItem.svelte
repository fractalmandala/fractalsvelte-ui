<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck } from '@fractaldesign/icons/lucide';
	import {
		Select as BitsListbox,
		type SelectItemProps as BitsListboxItemProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface ListboxItemProps extends Omit<BitsListboxItemProps, 'class'> {
		class?: ClassValue;
	}

	let {
		value,
		label,
		disabled = false,
		onHighlight,
		onUnhighlight,
		ref = $bindable(null),
		class: className,
		children: customChildren,
		child,
		...restProps
	}: ListboxItemProps = $props();
</script>

<BitsListbox.Item
	{value}
	{label}
	{disabled}
	{onHighlight}
	{onUnhighlight}
	bind:ref
	data-slot="listbox-item"
	class={[
		'row ycenter xbetween gap-sm wfull px-sm py-xs mincurved text-sm text-primary select-none pointer focus-none',
		className
	]}
	{...restProps}
	{child}
>
	{#snippet children(snippetProps)}
		<span class="min0">
			{#if customChildren}
				{@render customChildren(snippetProps)}
			{:else}
				{label ?? value}
			{/if}
		</span>
		<span class="row xcenter ycenter shrink-0 h-sm square text-theme" aria-hidden="true">
			{#if snippetProps.selected}
				<Icon icon={luCheck} size={14} />
			{/if}
		</span>
	{/snippet}
</BitsListbox.Item>
