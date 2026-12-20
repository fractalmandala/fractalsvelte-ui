<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface CardFooterProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		gap?: Gap;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: CardFooterProps = $props();
</script>

<footer
	bind:this={ref}
	data-slot="card-footer"
	class={['row ycenter', gap, className]}
	{...restProps}
>
	{@render children?.()}
</footer>
