<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuPortalProps as BitsMenuPortalProps
	} from 'bits-ui';

	export type MenuPortalProps = BitsMenuPortalProps;

	let { children, ...restProps }: MenuPortalProps = $props();
</script>

<BitsMenu.Portal {...restProps}>
	{@render children?.()}
</BitsMenu.Portal>
