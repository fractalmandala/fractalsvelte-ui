<script lang="ts">
	import {
		ContextMenu as BitsContextMenu,
		type ContextMenuRootProps as BitsContextMenuRootProps
	} from 'bits-ui';

	export type ContextMenuRootProps = BitsContextMenuRootProps;

	let {
		open = $bindable(false),
		onOpenChange,
		onOpenChangeComplete,
		children
	}: ContextMenuRootProps = $props();
</script>

<BitsContextMenu.Root bind:open {onOpenChange} {onOpenChangeComplete}>
	{@render children?.()}
</BitsContextMenu.Root>
