<script lang="ts">
	import {
		AlertDialog as BitsAlertDialog,
		type AlertDialogContentProps as BitsAlertDialogContentProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import {
		defaultContainerShape,
		defaultOverlaySurface,
		defaultPad,
		resolveWidthClass,
		type ContainerShape,
		type Gap,
		type OverlaySurface,
		type Pad,
		type Width
	} from '../../tokens.js';

	export interface AlertDialogContentProps extends Omit<BitsAlertDialogContentProps, 'class'> {
		surface?: OverlaySurface;
		shape?: ContainerShape;
		pad?: Pad;
		width?: Width;
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		surface = defaultOverlaySurface,
		shape = defaultContainerShape,
		pad = defaultPad === 'pad-bs' ? 'pad-lg' : defaultPad,
		width = 'width-sm',
		gap = 'gap-bs',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AlertDialogContentProps = $props();

	const widthClass = $derived(resolveWidthClass(width));
</script>

<BitsAlertDialog.Content
	bind:ref
	data-slot="alert-dialog-content"
	data-shape={shape}
	class={[
		'modal-pos z-modal box ta-l spring spring-snappy focus-none',
		surface,
		pad,
		gap,
		widthClass,
		className
	]}
	{...restProps}
	{child}
	{children}
/>
