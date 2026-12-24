<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap, Pad, TextSize } from '../../tokens.js';
	import { useAppShellContext } from './context.js';

	export interface AppShellMainProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		solo?: boolean;
		scroll?: boolean;
		stack?: boolean;
		gap?: Gap;
		pad?: Pad;
		textSize?: TextSize;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		solo = false,
		scroll = false,
		stack = true,
		gap,
		pad,
		textSize,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AppShellMainProps = $props();

	const shell = useAppShellContext();
	const isFit = $derived(shell.fit());
</script>

<main
	bind:this={ref}
	data-slot="app-shell-main"
	data-solo={solo || undefined}
	class={[
		'main-section',
		stack ? 'box' : '',
		solo ? 'solo' : '',
		scroll ? 'scroll-y scroll-thin min0' : 'min0',
		isFit ? 'grow' : '',
		gap,
		pad,
		textSize,
		className
	]}
	{...restProps}
>
	{@render children?.()}
</main>
