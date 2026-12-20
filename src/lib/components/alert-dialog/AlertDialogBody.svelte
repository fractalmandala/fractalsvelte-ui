<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface AlertDialogBodyProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		gap?: Gap;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		gap = 'gap-sm',
		class: className,
		children,
		...restProps
	}: AlertDialogBodyProps = $props();
</script>

<div
	data-slot="alert-dialog-body"
	class={['box scroll-y min0 ta-l py-sm bt-sub bb-sub', gap, className]}
	{...restProps}
>
	{@render children?.()}
</div>
