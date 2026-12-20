<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface CardDescriptionProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'class' | 'children'> {
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLParagraphElement | null;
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
	}: CardDescriptionProps = $props();
</script>

<p
	bind:this={ref}
	data-slot="card-description"
	data-text-size={textSize}
	class={['card-desc', textColor, className]}
	{...restProps}
>
	{@render children?.()}
</p>
