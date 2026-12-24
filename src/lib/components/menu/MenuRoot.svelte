<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuRootProps as BitsMenuRootProps
	} from 'bits-ui';

	export type MenuRootProps = BitsMenuRootProps;

	let {
		open = $bindable(false),
		dir = 'ltr',
		onOpenChange,
		onOpenChangeComplete,
		children
	}: MenuRootProps = $props();
</script>

<BitsMenu.Root bind:open {dir} {onOpenChange} {onOpenChangeComplete}>
	{@render children?.()}
</BitsMenu.Root>
