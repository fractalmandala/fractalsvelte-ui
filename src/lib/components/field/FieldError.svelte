<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextSize } from '../../tokens.js';

	export interface FieldErrorProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'class' | 'children'> {
		textSize?: TextSize;
		ref?: HTMLParagraphElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		textSize = 'text-xs',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FieldErrorProps = $props();
</script>

<p
	bind:this={ref}
	role="alert"
	data-slot="field-error"
	data-text-size={textSize}
	class={['text-danger', className]}
	{...restProps}
>
	{@render children?.()}
</p>
