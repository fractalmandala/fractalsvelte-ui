<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';
	import { useTextShimmerContext } from './context.js';
	import { TEXT_SHIMMER_LABEL_STACK } from './text-shimmer-tokens.js';

	export interface TextShimmerLabelProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children' | 'style'> {
		text?: string;
		textColor?: TextColor;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
	}

	let {
		text = '',
		textColor = 'text-secondary',
		ref = $bindable(null),
		class: className,
		...restProps
	}: TextShimmerLabelProps = $props();

	const shimmer = useTextShimmerContext();
</script>

<span
	bind:this={ref}
	data-slot="text-shimmer-label"
	class={['relative', 'inline-block', 'wmin0', 'min0', textColor, TEXT_SHIMMER_LABEL_STACK[shimmer.layer()], className]}
	{...restProps}
>{text}</span>
