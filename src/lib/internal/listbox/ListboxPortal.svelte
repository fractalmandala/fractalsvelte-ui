<script lang="ts">
	import {
		Select as BitsListbox,
		type SelectPortalProps as BitsListboxPortalProps
	} from 'bits-ui';

	export type ListboxPortalProps = BitsListboxPortalProps;

	let { children, ...restProps }: ListboxPortalProps = $props();
</script>

<BitsListbox.Portal {...restProps}>
	{@render children?.()}
</BitsListbox.Portal>
