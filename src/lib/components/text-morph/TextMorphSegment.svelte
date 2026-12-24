<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import { useTextMorphContext } from './context.js';
	import { TEXT_MORPH_NBSP } from './text-morph-tokens.js';

	export interface TextMorphSegmentProps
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
	}: TextMorphSegmentProps = $props();

	const morph = useTextMorphContext();
	const glyph = $derived(text === ' ' ? TEXT_MORPH_NBSP : text);
</script>

<span
	bind:this={ref}
	aria-hidden="true"
	data-slot="text-morph-segment"
	data-index={index}
	class={['inline-block', morph.animClass(), morph.enterClass(), morph.springClass(), className]}
	{@attach cssVars(() => ({ '--i': String(index) }))}
	{...restProps}
>{glyph}</span>
