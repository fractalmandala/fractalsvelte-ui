<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface DialogBodyProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		gap?: Gap;
		class?: ClassValue;
		children?: Snippet;
	}

	let { gap = 'gap-sm', class: className, children, ...restProps }: DialogBodyProps = $props();
</script>

<div data-slot="dialog-body" class={['box scroll-y min0 ta-l py-sm bt-sub bb-sub', gap, className]} {...restProps}>
	{@render children?.()}
</div>
