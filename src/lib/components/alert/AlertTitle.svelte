<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface AlertTitleProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		textSize = 'text-sm',
		textColor,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: AlertTitleProps = $props();
</script>

<strong
	bind:this={ref}
	data-slot="alert-title"
	data-text-size={textSize}
	class={['weight-600', textColor, className]}
	{...restProps}
>
	{@render children?.()}
</strong>
