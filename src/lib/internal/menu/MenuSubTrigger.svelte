<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronRight } from '@fractaldesign/icons/lucide';
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuSubTriggerProps as BitsMenuSubTriggerProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface MenuSubTriggerProps extends Omit<BitsMenuSubTriggerProps, 'class'> {
		inset?: boolean;
		class?: ClassValue;
	}

	let {
		inset = false,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MenuSubTriggerProps = $props();
</script>

{#if child}
	<BitsMenu.SubTrigger
		bind:ref
		data-slot="menu-sub-trigger"
		class={[
			'row ycenter xbetween gap-sm wfull px-sm py-xs mincurved text-sm text-primary select-none pointer focus-none',
			inset && 'pl-xl',
			className
		]}
		{...restProps}
		{child}
	>
		{@render children?.()}
	</BitsMenu.SubTrigger>
{:else}
	<BitsMenu.SubTrigger
		bind:ref
		data-slot="menu-sub-trigger"
		class={[
			'row ycenter xbetween gap-sm wfull px-sm py-xs mincurved text-sm text-primary select-none pointer focus-none',
			inset && 'pl-xl',
			className
		]}
		{...restProps}
	>
		<span class="row ycenter gap-sm min0">
			{@render children?.()}
		</span>
		<Icon icon={luChevronRight} size={14} class="text-muted shrink-0" />
	</BitsMenu.SubTrigger>
{/if}
