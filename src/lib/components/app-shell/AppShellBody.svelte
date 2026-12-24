<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';
	import { useAppShellContext } from './context.js';

	export interface AppShellBodyProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		clamped?: boolean;
		gap?: Gap;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		clamped,
		gap,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AppShellBodyProps = $props();

	const shell = useAppShellContext();
	const isClamped = $derived(clamped ?? shell.clamped());
	const isFit = $derived(shell.fit());
</script>

<div
	bind:this={ref}
	data-slot="app-shell-body"
	data-clamped={isClamped || undefined}
	class={[
		'app-main',
		isClamped ? 'clamped' : '',
		isFit ? 'min0' : '',
		gap,
		className
	]}
	{...restProps}
>
	{@render children?.()}
</div>
