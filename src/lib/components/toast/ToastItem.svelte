<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luX } from '@fractaldesign/icons/lucide';
	import { untrack } from 'svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { TONE_TEXT_CLASS } from '../../internal/tone-classes.js';
	import { getToastRootContext, setToastItemContext } from './context.js';
	import type { ToastActionData } from './toast-controller.svelte.js';
	import { swipeOffset } from './toast-swipe.js';
	import {
		DEFAULT_TOAST_DURATION,
		TOAST_EXIT_MS,
		TOAST_SWIPE_THRESHOLD,
		TOAST_TICK_MS,
		TOAST_TONE_ICON,
		toastIsSticky,
		type ToastDismissReason
	} from './toast-tokens.js';
	import type { ContainerShape, OverlaySurface, Pad, Gap, TextColor, Tone } from '../../tokens.js';
	import ToastAction from './ToastAction.svelte';
	import ToastClose from './ToastClose.svelte';
	import ToastDescription from './ToastDescription.svelte';
	import ToastProgress from './ToastProgress.svelte';
	import ToastTitle from './ToastTitle.svelte';

	export interface ToastItemProps extends Omit<
		HTMLAttributes<HTMLDivElement>,
		| 'class'
		| 'children'
		| 'role'
		| 'tabindex'
		| 'onclose'
		| 'onpointerdown'
		| 'onpointermove'
		| 'onpointerup'
		| 'onpointercancel'
		| 'onkeydown'
		| 'onfocusin'
		| 'onfocusout'
		| 'onpointerenter'
		| 'onpointerleave'
	> {
		id?: string;
		open?: boolean;
		title?: string;
		description?: string;
		tone?: Tone;
		duration?: number;
		dismissible?: boolean;
		action?: ToastActionData;
		version?: number;
		showIcon?: boolean;
		surface?: OverlaySurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		textColor?: TextColor;
		onclose?: (reason: ToastDismissReason) => void;
		onhidden?: () => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		id,
		open = $bindable(true),
		title,
		description,
		tone = 'info',
		duration = DEFAULT_TOAST_DURATION,
		dismissible = true,
		action,
		version = 0,
		showIcon = true,
		surface = 'overlayed',
		shape = 'modern',
		pad = 'pad-md',
		gap = 'gap-sm',
		textColor,
		onclose,
		onhidden,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ToastItemProps = $props();

	const rootCtx = getToastRootContext();

	let hovered = $state(false);
	let focused = $state(false);
	let dragging = $state(false);
	let dragX = $state(0);
	let hiddenFired = $state(false);
	let startX = 0;
	let activePointer = -1;

	const autoMs = $derived(toastIsSticky(duration) ? Infinity : duration);
	let remaining = $state<number>(Number.POSITIVE_INFINITY);
	let phase = $state<'open' | 'closing' | 'gone'>(open ? 'open' : 'gone');

	const viewportPaused = $derived.by(() => (rootCtx ? rootCtx.paused() : false));
	const paused = $derived(hovered || focused || viewportPaused);
	const fraction = $derived(
		Number.isFinite(autoMs) && autoMs > 0 ? Math.max(0, Math.min(1, remaining / autoMs)) : 0
	);

	function requestClose(reason: ToastDismissReason) {
		if (phase !== 'open') return;
		open = false;
		onclose?.(reason);
	}

	setToastItemContext({
		requestClose,
		fraction: () => fraction,
		dismissible: () => dismissible
	});

	$effect(() => {
		if (open) {
			if (phase !== 'open') phase = 'open';
			return;
		}
		if (phase === 'open') {
			phase = 'closing';
			const exitTimer = setTimeout(() => {
				phase = 'gone';
			}, TOAST_EXIT_MS);
			return () => clearTimeout(exitTimer);
		}
	});

	$effect(() => {
		if (phase === 'gone') {
			if (!hiddenFired) {
				hiddenFired = true;
				onhidden?.();
			}
			return;
		}
		hiddenFired = false;
	});

	$effect(() => {
		void version;
		if (open) remaining = autoMs;
	});

	$effect(() => {
		void version;
		const isOpen = open && phase === 'open';
		const isPaused = paused;
		const limit = autoMs;
		if (!isOpen || isPaused || !Number.isFinite(limit) || limit <= 0) return;
		const timer = setInterval(() => {
			const next = Math.max(0, untrack(() => remaining) - TOAST_TICK_MS);
			remaining = next;
			if (next <= 0) requestClose('timer');
		}, TOAST_TICK_MS);
		return () => clearInterval(timer);
	});

	function handlePointerDown(event: PointerEvent) {
		if (!dismissible || event.button !== 0) return;
		dragging = true;
		startX = event.clientX;
		activePointer = event.pointerId;
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
	}

	function handlePointerMove(event: PointerEvent) {
		if (!dragging || event.pointerId !== activePointer) return;
		dragX = event.clientX - startX;
	}

	function handlePointerUp(event: PointerEvent) {
		if (!dragging || event.pointerId !== activePointer) return;
		dragging = false;
		const offset = dragX;
		dragX = 0;
		if (Math.abs(offset) >= TOAST_SWIPE_THRESHOLD) requestClose('swipe');
	}
</script>

<div
	bind:this={ref}
	data-slot="toast-item"
	{id}
	role={tone === 'danger' ? 'alert' : 'status'}
	tabindex="-1"
	{...restProps}
	class={[
		'box overflow-hidden focus-ring',
		surface,
		shape,
		pad,
		gap,
		!dragging && 'spring spring-snappy',
		dragging && 'select-none touch-none',
		phase === 'closing' && 'anim-fade-out pointer-none',
		phase === 'gone' && 'display-none',
		textColor,
		className
	]}
	{@attach swipeOffset(dragX)}
	onpointerenter={() => (hovered = true)}
	onpointerleave={() => (hovered = false)}
	onfocusin={() => (focused = true)}
	onfocusout={(event: FocusEvent) => {
		const next = event.relatedTarget;
		if (!(next instanceof Node) || !ref?.contains(next)) focused = false;
	}}
	onkeydown={(event: KeyboardEvent) => {
		if (event.key === 'Escape' && dismissible) requestClose('escape');
	}}
	onpointerdown={handlePointerDown}
	onpointermove={handlePointerMove}
	onpointerup={handlePointerUp}
	onpointercancel={() => {
		dragging = false;
		dragX = 0;
	}}
>
	<div class="row ytop gap-md min0">
		{#if showIcon}
			<span class={['row ycenter shrink-0', TONE_TEXT_CLASS[tone]]} aria-hidden="true">
				<Icon icon={TOAST_TONE_ICON[tone]} />
			</span>
		{/if}
		<div class="box grow min0">
			{#if title}
				<ToastTitle {tone} {textColor}>{title}</ToastTitle>
			{/if}
			{#if description}
				<ToastDescription {textColor}>{description}</ToastDescription>
			{/if}
			{@render children?.()}
			{#if action}
				<div class="row ycenter xleft">
					<ToastAction
						label={action.label}
						keepOpen={action.keepsOpen ?? false}
						onclick={() => action.onClick(id ?? '')}
					/>
				</div>
			{/if}
		</div>
		{#if dismissible}
			<ToastClose />
		{/if}
	</div>
	{#if Number.isFinite(autoMs)}
		<ToastProgress {tone} />
	{/if}
</div>
