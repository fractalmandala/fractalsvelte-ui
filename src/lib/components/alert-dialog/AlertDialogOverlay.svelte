<script lang="ts">
	import {
		AlertDialog as BitsAlertDialog,
		type AlertDialogOverlayProps as BitsAlertDialogOverlayProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface AlertDialogOverlayProps extends Omit<BitsAlertDialogOverlayProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AlertDialogOverlayProps = $props();
</script>

<BitsAlertDialog.Overlay
	bind:ref
	data-slot="alert-dialog-overlay"
	class={['fixed cover z-modal bg-scrim backdrop-blur spring spring-snappy', className]}
	{...restProps}
	{child}
	{children}
/>
