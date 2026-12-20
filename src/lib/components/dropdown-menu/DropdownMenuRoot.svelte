<script lang="ts">
	import {
		DropdownMenu as BitsDropdownMenu,
		type DropdownMenuRootProps as BitsDropdownMenuRootProps
	} from 'bits-ui';

	export type DropdownMenuRootProps = BitsDropdownMenuRootProps;

	let {
		open = $bindable(false),
		dir = 'ltr',
		onOpenChange,
		onOpenChangeComplete,
		children
	}: DropdownMenuRootProps = $props();
</script>

<BitsDropdownMenu.Root bind:open {dir} {onOpenChange} {onOpenChangeComplete}>
	{@render children?.()}
</BitsDropdownMenu.Root>
