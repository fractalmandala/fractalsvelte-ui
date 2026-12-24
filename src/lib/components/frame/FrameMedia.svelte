<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';

	export interface FrameMediaProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FrameMediaProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="frame-media"
	class={['grow', 'min0', 'relative', className]}
	{...restProps}
>
	{@render children?.()}
</div>
