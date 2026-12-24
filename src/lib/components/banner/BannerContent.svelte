<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { useBannerContext } from './context.js';

	export interface BannerContentProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		title?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		title,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: BannerContentProps = $props();

	const context = useBannerContext();
	const titleText = $derived(context.titleText());
</script>

<div
	bind:this={ref}
	data-slot="banner-content"
	class={['box', 'gap-xs', 'grow', 'min0', className]}
	{...restProps}
>
	{#if title}
		<strong class={['weight-600', titleText]}>{title}</strong>
	{/if}
	{@render children?.()}
</div>
