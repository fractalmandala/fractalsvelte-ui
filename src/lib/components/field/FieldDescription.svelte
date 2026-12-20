<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface FieldDescriptionProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'class' | 'children'> {
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLParagraphElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		textSize = 'text-xs',
		textColor = 'text-muted',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FieldDescriptionProps = $props();
</script>

<p
	bind:this={ref}
	data-slot="field-description"
	data-text-size={textSize}
	class={[textColor, className]}
	{...restProps}
>
	{@render children?.()}
</p>
