<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuSubProps as BitsMenuSubProps
	} from 'bits-ui';

	export type MenuSubProps = BitsMenuSubProps;

	let {
		open = $bindable(false),
		onOpenChange,
		onOpenChangeComplete,
		children
	}: MenuSubProps = $props();
</script>

<BitsMenu.Sub bind:open {onOpenChange} {onOpenChangeComplete}>
	{@render children?.()}
</BitsMenu.Sub>
