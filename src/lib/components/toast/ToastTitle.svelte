<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, Tone } from '../../tokens.js';

	export interface ToastTitleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		tone?: Tone;
		textColor?: TextColor;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		tone,
		textColor,
		class: className,
		children,
		...restProps
	}: ToastTitleProps = $props();

	const colorClass = $derived(textColor ?? (tone === 'danger' ? 'text-danger' : 'text-primary'));
</script>

<div data-slot="toast-title" class={['card-title text-sm weight-600 truncate', colorClass, className]} {...restProps}>
	{@render children?.()}
</div>
