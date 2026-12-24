<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { useTextRevealContext } from './context.js';
	import TextRevealSegment from './TextRevealSegment.svelte';
	import { TEXT_REVEAL_NBSP, textRevealSegments } from './text-reveal-tokens.js';

	export interface TextRevealLineProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children' | 'style'> {
		text?: string;
		offset?: number;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
	}

	let {
		text = '',
		offset = 0,
		ref = $bindable(null),
		class: className,
		...restProps
	}: TextRevealLineProps = $props();

	const reveal = useTextRevealContext();
	const isWord = $derived(reveal.unit() === 'word');
	const segments = $derived(text === '' ? [TEXT_REVEAL_NBSP] : textRevealSegments(text, reveal.unit()));
</script>

<span
	bind:this={ref}
	aria-hidden="true"
	data-slot="text-reveal-line"
	class={['row', 'wmin0', 'min0', isWord ? 'wrap' : undefined, isWord ? reveal.gapClass() : undefined, className]}
	{...restProps}
>
	{#each segments as piece, index (`${offset + index}-${piece}`)}
		<TextRevealSegment text={piece} index={offset + index} />
	{/each}
</span>
