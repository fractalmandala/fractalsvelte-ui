<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap, Size } from '../../tokens.js';
	import { APP_SHELL_SURFACE_CLASS, type AppShellSurface } from './app-shell-tokens.js';
	import { useAppShellContext } from './context.js';

	export interface AppShellHeaderProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		clamped?: boolean;
		sticky?: boolean;
		bordered?: boolean;
		surface?: AppShellSurface;
		size?: Size;
		gap?: Gap;
		label?: string;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		clamped,
		sticky = true,
		bordered = true,
		surface = 'surface',
		size,
		gap,
		label,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AppShellHeaderProps = $props();

	const shell = useAppShellContext();
	const isClamped = $derived(clamped ?? shell.clamped());
</script>

<header
	bind:this={ref}
	data-slot="app-shell-header"
	data-sticky={sticky}
	aria-label={label}
	class={[
		'app-header',
		APP_SHELL_SURFACE_CLASS[surface],
		bordered ? 'bb-sub' : '',
		sticky ? '' : 'relative',
		isClamped ? 'clamped' : '',
		size,
		gap,
		className
	]}
	{...restProps}
>
	{@render children?.()}
</header>
