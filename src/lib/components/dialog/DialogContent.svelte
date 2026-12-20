<script lang="ts">
	import { Dialog as BitsDialog, type DialogContentProps as BitsDialogContentProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import {
		defaultContainerShape,
		defaultOverlaySurface,
		defaultPad,
		defaultWidth,
		resolveWidthClass,
		type ContainerShape,
		type Gap,
		type OverlaySurface,
		type Pad,
		type Width
	} from '../../tokens.js';

	export interface DialogContentProps extends Omit<BitsDialogContentProps, 'class'> {
		surface?: OverlaySurface;
		shape?: ContainerShape;
		pad?: Pad;
		width?: Width;
		gap?: Gap;
		dismissible?: boolean;
		onDismissAttempt?: (reason: 'escape' | 'outside') => void;
		class?: ClassValue;
	}

	let {
		surface = defaultOverlaySurface,
		shape = defaultContainerShape,
		pad = defaultPad === 'pad-bs' ? 'pad-lg' : defaultPad,
		width = defaultWidth,
		gap = 'gap-bs',
		dismissible = true,
		onDismissAttempt,
		onEscapeKeydown,
		onInteractOutside,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: DialogContentProps = $props();

	const widthClass = $derived(resolveWidthClass(width));

	function handleEscapeKeydown(event: KeyboardEvent) {
		onEscapeKeydown?.(event);
		if (!dismissible) {
			event.preventDefault();
			onDismissAttempt?.('escape');
		}
	}

	function handleInteractOutside(event: PointerEvent) {
		onInteractOutside?.(event);
		if (!dismissible) {
			event.preventDefault();
			onDismissAttempt?.('outside');
		}
	}
</script>

<BitsDialog.Content
	bind:ref
	data-slot="dialog-content"
	data-shape={shape}
	class={[
		'modal-pos z-modal box ta-l spring spring-snappy focus-none',
		surface,
		pad,
		gap,
		widthClass,
		className
	]}
	onEscapeKeydown={handleEscapeKeydown}
	onInteractOutside={handleInteractOutside}
	{...restProps}
	{child}
	{children}
/>
