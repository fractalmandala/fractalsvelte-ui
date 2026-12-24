<script lang="ts">
	import { Dialog as BitsDialog, type DialogContentProps as BitsDialogContentProps } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { sheetEntrance } from './drawer-entrance.js';
	import {
		DRAWER_DATA_SIDE,
		DRAWER_EDGE_CLASS,
		defaultDrawerSide,
		type DrawerSide
	} from './drawer-tokens.js';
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
		type Size,
		type Width
	} from '../../tokens.js';

	export interface DrawerContentProps extends Omit<
		BitsDialogContentProps,
		'class' | 'child' | 'children'
	> {
		side?: DrawerSide;
		width?: Width;
		height?: Size;
		surface?: OverlaySurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		dismissible?: boolean;
		onDismissAttempt?: (reason: 'escape' | 'outside') => void;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		side = defaultDrawerSide,
		width = defaultWidth,
		height = 'h-2xl',
		surface = defaultOverlaySurface,
		shape = defaultContainerShape,
		pad = defaultPad === 'pad-bs' ? 'pad-lg' : defaultPad,
		gap = 'gap-bs',
		dismissible = true,
		onDismissAttempt,
		onEscapeKeydown,
		onInteractOutside,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: DrawerContentProps = $props();

	const edgeClass = $derived(DRAWER_EDGE_CLASS[side]);
	const dataSide = $derived(DRAWER_DATA_SIDE[side]);
	const sizeClass = $derived(
		side === 'start' || side === 'end' ? resolveWidthClass(width) : height
	);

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
	data-slot="drawer-content"
	data-side={dataSide}
	data-shape={shape}
	class={[
		'layer dialog sheet z-modal box ta-l spring spring-snappy focus-none overflow-hidden',
		surface,
		pad,
		gap,
		edgeClass,
		className
	]}
	{@attach sheetEntrance(side)}
	onEscapeKeydown={handleEscapeKeydown}
	onInteractOutside={handleInteractOutside}
	{...restProps}
>
	<div data-slot="drawer-panel" class={['box grow min0', sizeClass]}>
		{@render children?.()}
	</div>
</BitsDialog.Content>
