<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import { useTextRevealContext } from './context.js';
	import { TEXT_REVEAL_NBSP } from './text-reveal-tokens.js';

	export interface TextRevealSegmentProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children' | 'style'> {
		text?: string;
		index?: number;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
	}

	let {
		text = '',
		index = 0,
		ref = $bindable(null),
		class: className,
		...restProps
	}: TextRevealSegmentProps = $props();

	const reveal = useTextRevealContext();
	const glyph = $derived(text === ' ' ? TEXT_REVEAL_NBSP : text);
</script>

<span
	bind:this={ref}
	aria-hidden="true"
	data-slot="text-reveal-segment"
	data-index={index}
	class={['inline-block', 'wmin0', 'min0', reveal.clip() ? 'overflow-hidden' : 'overflow-visible', className]}
	{@attach cssVars(() => ({ '--i': String(index) }))}
	{...restProps}
><span
	class={['inline-block', 'anim-in', reveal.enterClass(), reveal.springClass()]}
>{glyph}</span></span>
