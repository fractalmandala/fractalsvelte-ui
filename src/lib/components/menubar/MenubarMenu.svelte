<script lang="ts">
	import { Menubar as BitsMenubar, type MenubarMenuProps as BitsMenubarMenuProps } from 'bits-ui';

	export type MenubarMenuProps = BitsMenubarMenuProps;

	let { value, onOpenChange, children }: MenubarMenuProps = $props();
</script>

<BitsMenubar.Menu {value} {onOpenChange}>
	{@render children?.()}
</BitsMenubar.Menu>
