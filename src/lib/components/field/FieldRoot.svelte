<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface FieldRootProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		gap?: Gap;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		gap = 'gap-xs',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FieldRootProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="field"
	class={['box wfull', gap, className]}
	{...restProps}
>
	{@render children?.()}
</div>
