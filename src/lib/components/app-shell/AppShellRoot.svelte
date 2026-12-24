<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextSize } from '../../tokens.js';
	import { APP_SHELL_SURFACE_CLASS, type AppShellSurface } from './app-shell-tokens.js';
	import { setAppShellContext } from './context.js';

	export interface AppShellRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'onkeydown'> {
		sidebarOpen?: boolean;
		fit?: boolean;
		clamped?: boolean;
		surface?: AppShellSurface;
		textSize?: TextSize;
		dismissable?: boolean;
		onSidebarOpenChange?: (open: boolean) => void;
		onKeyDown?: (event: KeyboardEvent & { currentTarget: HTMLDivElement }) => void;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		sidebarOpen = $bindable(true),
		fit = false,
		clamped = false,
		surface = 'main',
		textSize = 'text-md',
		dismissable = true,
		onSidebarOpenChange,
		onKeyDown,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AppShellRootProps = $props();

	function setOpen(next: boolean) {
		sidebarOpen = next;
		onSidebarOpenChange?.(next);
	}

	function handleKeyDown(event: KeyboardEvent & { currentTarget: HTMLDivElement }) {
		if (dismissable && sidebarOpen && event.key === 'Escape') {
			event.stopPropagation();
			setOpen(false);
		}
		onKeyDown?.(event);
	}

	setAppShellContext({
		fit: () => fit,
		clamped: () => clamped,
		sidebarOpen: () => sidebarOpen,
		setSidebarOpen: setOpen
	});
</script>

<div
	bind:this={ref}
	data-slot="app-shell"
	data-surface={surface}
	data-fit={fit || undefined}
	data-sidebar-open={sidebarOpen}
	class={[
		'app-shell',
		APP_SHELL_SURFACE_CLASS[surface],
		textSize,
		sidebarOpen ? 'open' : '',
		fit ? 'hfull min0 overflow-hidden' : '',
		className
	]}
	onkeydown={handleKeyDown}
	{...restProps}
>
	{@render children?.()}
</div>
