<script lang="ts">
	import { Dialog as BitsDialog, type DialogOverlayProps as BitsDialogOverlayProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface DialogOverlayProps extends Omit<BitsDialogOverlayProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: DialogOverlayProps = $props();
</script>

<BitsDialog.Overlay
	bind:ref
	data-slot="dialog-overlay"
	class={['fixed cover z-modal bg-scrim backdrop-blur spring spring-snappy', className]}
	{...restProps}
	{child}
	{children}
/>
