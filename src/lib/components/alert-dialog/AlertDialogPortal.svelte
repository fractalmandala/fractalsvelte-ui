<script lang="ts">
	import {
		AlertDialog as BitsAlertDialog,
		type AlertDialogPortalProps as BitsAlertDialogPortalProps
	} from 'bits-ui';

	export type AlertDialogPortalProps = BitsAlertDialogPortalProps;

	let { children, ...restProps }: AlertDialogPortalProps = $props();
</script>

<BitsAlertDialog.Portal {...restProps}>
	{@render children?.()}
</BitsAlertDialog.Portal>
