<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuGroupHeadingProps as BitsMenuGroupHeadingProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface MenuGroupHeadingProps extends Omit<BitsMenuGroupHeadingProps, 'class'> {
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
	}: MenuGroupHeadingProps = $props();
</script>

<BitsMenu.GroupHeading
	bind:ref
	data-slot="menu-group-heading"
	class={[
		'px-sm py-xs text-xs weight-600 text-muted select-none',
		inset && 'pl-xl',
		className
	]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsMenu.GroupHeading>
