<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';

	export interface ToastDescriptionProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		textColor?: TextColor;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		textColor = 'text-secondary',
		class: className,
		children,
		...restProps
	}: ToastDescriptionProps = $props();
</script>

<div data-slot="toast-description" class={['card-desc text-sm lh14', textColor, className]} {...restProps}>
	{@render children?.()}
</div>
