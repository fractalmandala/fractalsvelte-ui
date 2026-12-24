<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { useSideNavContext } from './context.js';

	export interface SideNavGroupProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'role'> {
		label?: string;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: SideNavGroupProps = $props();

	const uid = $props.id();
	const headingId = $derived(`${uid}-heading`);

	const nav = useSideNavContext();
	const narrow = $derived(nav.collapsed());
	const showsHeading = $derived(Boolean(label) && !narrow);
</script>

<div
	bind:this={ref}
	role="group"
	aria-labelledby={showsHeading ? headingId : undefined}
	aria-label={showsHeading ? undefined : label}
	data-slot="side-nav-group"
	class={['nav-section gap-xs min0 wfull', className]}
	{...restProps}
>
	{#if showsHeading}
		<p id={headingId} class="nav-header text-sm text-muted">{label}</p>
	{/if}
	{@render children?.()}
</div>
