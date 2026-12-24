<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap, Pad } from '../../tokens.js';
	import {
		APP_SHELL_DEFAULT_LABEL,
		APP_SHELL_SIDEBAR_BORDER,
		APP_SHELL_SIDEBAR_CLASS,
		APP_SHELL_SURFACE_CLASS,
		type AppShellSide,
		type AppShellSurface
	} from './app-shell-tokens.js';
	import { useAppShellContext } from './context.js';

	export interface AppShellSidebarProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		side?: AppShellSide;
		label?: string;
		collapsible?: boolean;
		surface?: AppShellSurface;
		bordered?: boolean;
		pad?: Pad;
		gap?: Gap;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		side = 'left',
		label,
		collapsible = false,
		surface = 'panel',
		bordered = true,
		pad = 'pad-sm',
		gap,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AppShellSidebarProps = $props();

	const shell = useAppShellContext();
	const open = $derived(shell.sidebarOpen());
	const isFit = $derived(shell.fit());
	const hidden = $derived(collapsible && !open);
</script>

<aside
	bind:this={ref}
	data-slot="app-shell-sidebar"
	data-side={side}
	data-open={open}
	aria-label={label ?? APP_SHELL_DEFAULT_LABEL[side]}
	class={[
		APP_SHELL_SIDEBAR_CLASS[side],
		'scroll-thin box',
		APP_SHELL_SURFACE_CLASS[surface],
		bordered ? APP_SHELL_SIDEBAR_BORDER[side] : '',
		hidden ? 'display-none' : '',
		isFit ? 'hfull min0' : '',
		pad,
		gap,
		className
	]}
	{...restProps}
>
	{@render children?.()}
</aside>
