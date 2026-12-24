<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap, Orientation } from '../../tokens.js';
	import { useThemeSwitchContext } from './context.js';

	export interface ThemeSwitchGroupProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		ariaLabel?: string;
		orientation?: Orientation;
		gap?: Gap;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		ariaLabel = 'Theme',
		orientation = 'horizontal',
		gap = 'gap-xs',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ThemeSwitchGroupProps = $props();

	const themeSwitch = useThemeSwitchContext();
	const current = $derived(themeSwitch.mode());
</script>

<div
	bind:this={ref}
	role="radiogroup"
	aria-label={ariaLabel}
	data-slot="theme-switch-group"
	data-orientation={orientation}
	data-mode={current}
	class={[
		orientation === 'vertical' ? 'box ytop' : 'row ycenter',
		'wmax shrink-0 pad-xs mincurved bg-panel border-subtle',
		gap,
		className
	]}
	{...restProps}
>
	{@render children?.()}
</div>
