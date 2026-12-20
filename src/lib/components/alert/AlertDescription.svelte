<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface AlertDescriptionProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'class' | 'children'> {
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
	}: AlertDescriptionProps = $props();
</script>

<p
	bind:this={ref}
	data-slot="alert-description"
	data-text-size={textSize}
	class={[textColor, className]}
	{...restProps}
>
	{@render children?.()}
</p>
