<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Align, Gap, TextSize } from '../../tokens.js';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { APP_SHELL_SURFACE_CLASS, type AppShellSurface } from './app-shell-tokens.js';
	import { useAppShellContext } from './context.js';

	export interface AppShellFooterProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		surface?: AppShellSurface;
		bordered?: boolean;
		clamped?: boolean;
		align?: Align;
		gap?: Gap;
		textSize?: TextSize;
		label?: string;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		surface = 'panel',
		bordered = true,
		clamped,
		align = 'center',
		gap,
		textSize = 'text-sm',
		label,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AppShellFooterProps = $props();

	const shell = useAppShellContext();
	const isClamped = $derived(clamped ?? shell.clamped());
	const ALIGN_ROW: Record<Align, string> = { start: 'ytop', center: 'ycenter', end: 'ybot' };
</script>

<footer
	bind:this={ref}
	data-slot="app-shell-footer"
	aria-label={label}
	class={[
		'app-footer',
		APP_SHELL_SURFACE_CLASS[surface],
		bordered ? 'bt-sub' : '',
		isClamped ? 'clamped' : '',
		textSize,
		ALIGN_ROW[align],
		gap,
		className
	]}
	{...restProps}
>
	{@render children?.()}
</footer>
