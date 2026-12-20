<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface AlertDialogHeaderProps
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
	}: AlertDialogHeaderProps = $props();
</script>

<header data-slot="alert-dialog-header" class={['box ta-l', gap, className]} {...restProps}>
	{@render children?.()}
</header>
