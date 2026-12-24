<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';

	export interface BannerActionsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: BannerActionsProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="banner-actions"
	class={['row wrap ycenter gap-sm shrink-0', className]}
	{...restProps}
>
	{@render children?.()}
</div>
