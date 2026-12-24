<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface TableCaptionProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLTableCaptionElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		textSize = 'text-sm',
		textColor = 'text-secondary',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TableCaptionProps = $props();
</script>

<caption
	bind:this={ref}
	data-slot="table-caption"
	data-text-size={textSize}
	class={['weight-500', textColor, className]}
	{...restProps}
>
	{@render children?.()}
</caption>
