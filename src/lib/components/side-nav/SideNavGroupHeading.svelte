<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { SIDE_NAV_HEADING_CLASS } from './side-nav-tokens.js';
	import { useSideNavContext } from './context.js';

	export interface SideNavGroupHeadingProps
		extends Omit<HTMLAttributes<HTMLParagraphElement>, 'class' | 'children'> {
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		textSize = 'text-xs',
		textColor = 'text-muted',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: SideNavGroupHeadingProps = $props();

	const nav = useSideNavContext();
</script>

{#if !nav.collapsed()}
	<p
		bind:this={ref}
		data-slot="side-nav-group-heading"
		class={[SIDE_NAV_HEADING_CLASS, textSize, textColor, className]}
		{...restProps}
	>
		{@render children?.()}
	</p>
{/if}
