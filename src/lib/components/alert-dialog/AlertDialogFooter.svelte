<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface AlertDialogFooterProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		gap?: Gap;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		gap = 'gap-sm',
		class: className,
		children,
		...restProps
	}: AlertDialogFooterProps = $props();
</script>

<footer
	data-slot="alert-dialog-footer"
	class={['row xright ycenter wrap', gap, className]}
	{...restProps}
>
	{@render children?.()}
</footer>
