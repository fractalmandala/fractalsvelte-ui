<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { setToastRootContext } from './context.js';
	import type { ToastController } from './toast-controller.svelte.js';
	import {
		defaultToastAlign,
		defaultToastSide,
		type ToastAlign,
		type ToastSide
	} from './toast-tokens.js';
	import type { Gap } from '../../tokens.js';

	export interface ToastRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'aria-label'> {
		side?: ToastSide;
		align?: ToastAlign;
		label?: string;
		gap?: Gap;
		controller?: ToastController;
		contained?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		side = defaultToastSide,
		align = defaultToastAlign,
		label = 'Notifications',
		gap = 'gap-sm',
		controller,
		contained = false,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ToastRootProps = $props();

	let hovered = $state(false);
	let focused = $state(false);

	setToastRootContext({
		side: () => side,
		align: () => align,
		gap: () => gap,
		controller: () => controller,
		paused: () => hovered || focused
	});
</script>

<div
	class={[
		contained ? 'absolute' : 'fixed',
		'cover z-toast box pointer-none pad-bs',
		side === 'top' ? 'ytop' : 'ybot',
		align === 'start' ? 'xleft' : align === 'end' ? 'xright' : 'xcenter',
		className
	]}
	{...restProps}
>
	<section
		bind:this={ref}
		data-slot="toast-region"
		aria-label={label}
		class={['box pointer-auto wmax ta-l', gap]}
		onpointerenter={() => (hovered = true)}
		onpointerleave={() => (hovered = false)}
		onfocusin={() => (focused = true)}
		onfocusout={(event: FocusEvent) => {
			const next = event.relatedTarget;
			if (!(next instanceof Node) || !ref?.contains(next)) focused = false;
		}}
	>
		{@render children?.()}
	</section>
</div>
