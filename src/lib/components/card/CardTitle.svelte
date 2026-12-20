<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface CardTitleProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'class' | 'children'> {
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLHeadingElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		textSize = 'text-md',
		textColor = 'text-primary',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: CardTitleProps = $props();
</script>

<h3
	bind:this={ref}
	data-slot="card-title"
	data-text-size={textSize}
	class={['card-title weight-600', textColor, className]}
	{...restProps}
>
	{@render children?.()}
</h3>
