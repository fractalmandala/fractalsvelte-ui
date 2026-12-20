<script lang="ts">
	import { Dialog as BitsDialog, type DialogPortalProps as BitsDialogPortalProps } from 'bits-ui';

	export type DialogPortalProps = BitsDialogPortalProps;

	let { children, ...restProps }: DialogPortalProps = $props();
</script>

<BitsDialog.Portal {...restProps}>
	{@render children?.()}
</BitsDialog.Portal>
