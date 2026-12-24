<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { defaultSideNavSeparatorSpacing, type SideNavSeparatorSpacing } from './side-nav-tokens.js';

	export interface SideNavSeparatorProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'role'> {
		spacing?: SideNavSeparatorSpacing;
		ref?: HTMLElement | null;
		class?: ClassValue;
	}

	let {
		spacing = defaultSideNavSeparatorSpacing,
		ref = $bindable(null),
		class: className,
		...restProps
	}: SideNavSeparatorProps = $props();
</script>

<div
	bind:this={ref}
	role="presentation"
	aria-hidden="true"
	data-slot="side-nav-separator"
	class={['bt-sub wfull', spacing, className]}
	{...restProps}
></div>
