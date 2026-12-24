<script lang="ts">
	import { Dialog as BitsDialog, type DialogContentProps as BitsDialogContentProps } from 'bits-ui';
	import { Icon } from '@fractaldesign/icons';
	import { luX } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import {
		defaultContainerShape,
		defaultOverlaySurface,
		type ContainerShape,
		type Gap,
		type OverlaySurface,
		type Pad,
		type Size,
		type Width,
		resolveWidthClass
	} from '../../tokens.js';
	import { useMobileNavContext } from './context.js';
	import {
		defaultMobileNavSide,
		MOBILE_NAV_EDGE_CLASS,
		MOBILE_NAV_ENTRY_OFFSET,
		MOBILE_NAV_SCROLL_CLASS,
		type MobileNavSide
	} from './mobile-nav-tokens.js';

	export interface MobileNavPanelProps extends Omit<BitsDialogContentProps, 'class' | 'children'> {
		side?: MobileNavSide;
		title?: string;
		ariaLabel?: string;
		closeLabel?: string;
		overlay?: boolean;
		dismissible?: boolean;
		width?: Width;
		height?: Size;
		surface?: OverlaySurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		onDismissAttempt?: (reason: 'escape' | 'outside') => void;
		header?: Snippet;
		footer?: Snippet;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		side = defaultMobileNavSide,
		title = '',
		ariaLabel,
		closeLabel = 'Close navigation',
		overlay = true,
		dismissible = true,
		width = 'width-sm',
		height = 'h-2xl',
		surface = defaultOverlaySurface,
		shape = defaultContainerShape,
		pad = 'pad-lg',
		gap = 'gap-md',
		onDismissAttempt,
		header,
		footer,
		onEscapeKeydown,
		onInteractOutside,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: MobileNavPanelProps = $props();

	const nav = useMobileNavContext();

	const edgeClass = $derived(MOBILE_NAV_EDGE_CLASS[side]);
	const offset = $derived(MOBILE_NAV_ENTRY_OFFSET[side]);
	const isVerticalRail = $derived(side === 'start' || side === 'end');
	const sizeClass = $derived(isVerticalRail ? resolveWidthClass(width) : height);
	const scrollClasses = $derived(MOBILE_NAV_SCROLL_CLASS[side]);
	const navLabel = $derived(ariaLabel || title || 'Navigation');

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

<BitsDialog.Portal>
	{#if overlay}
		<BitsDialog.Overlay
			data-slot="mobile-nav-overlay"
			class="fixed cover z-modal bg-scrim backdrop-blur spring spring-snappy"
		/>
	{/if}
	<BitsDialog.Content
		bind:ref
		aria-label={navLabel}
		data-slot="mobile-nav-panel"
		data-side={side}
		data-shape={shape}
		class={[
			'layer dialog sheet z-modal box ta-l spring spring-snappy focus-none overflow-hidden',
			surface,
			shape,
			pad,
			edgeClass,
			className
		]}
		{@attach cssVars(() => ({ '--enter-scale': '1', '--enter-x': offset.x, '--enter-y': offset.y }))}
		onEscapeKeydown={handleEscapeKeydown}
		onInteractOutside={handleInteractOutside}
		{...restProps}
	>
		<div data-slot="mobile-nav-shell" class={['box grow min0', gap, sizeClass]}>
			<div class="row ycenter xbetween gap-md min0 shrink-0">
				{#if header}
					<div class="row ycenter gap-sm min0 grow">{@render header()}</div>
				{:else}
					<span class="grow min0 truncate text-bs weight-600">{title}</span>
				{/if}
				<button
					type="button"
					class="row xcenter ycenter shrink-0 square h-lg mincurved text-muted pointer focus-ring state-hover"
					aria-label={closeLabel}
					onclick={() => nav.close()}
				>
					<Icon icon={luX} size={16} />
				</button>
			</div>
			<nav aria-label={navLabel} class={['box grow min0 wfull', ...scrollClasses]}>
				{@render children?.()}
			</nav>
			{#if footer}
				<div class="box gap-xs bt-sub shrink-0">{@render footer()}</div>
			{/if}
		</div>
	</BitsDialog.Content>
</BitsDialog.Portal>
