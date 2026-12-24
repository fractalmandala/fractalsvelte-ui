<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import { setTextMorphContext } from './context.js';
	import TextMorphSegment from './TextMorphSegment.svelte';
	import {
		TEXT_MORPH_DEFAULT_SPRING,
		TEXT_MORPH_DEFAULT_STAGGER,
		TEXT_MORPH_ENTER_CLASS,
		textMorphSegments,
		TEXT_MORPH_SPRING_CLASS,
		type TextMorphEnter,
		type TextMorphSpring,
		type TextMorphTag,
		type TextMorphUnit
	} from './text-morph-tokens.js';

	export interface TextMorphRootProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'style'> {
		text?: string;
		as?: TextMorphTag;
		unit?: TextMorphUnit;
		stagger?: number;
		enter?: TextMorphEnter;
		spring?: TextMorphSpring;
		animated?: boolean;
		id?: string;
		ref?: HTMLElement | null;
		class?: ClassValue;
	}

	let {
		text = '',
		as = 'span',
		unit = 'char',
		stagger = TEXT_MORPH_DEFAULT_STAGGER,
		enter = 'scale',
		spring = TEXT_MORPH_DEFAULT_SPRING,
		animated = true,
		id,
		ref = $bindable(null),
		class: className,
		...restProps
	}: TextMorphRootProps = $props();

	const segments = $derived(textMorphSegments(text, unit));
	const animClass = $derived(animated ? 'anim-in' : undefined);
	const enterClass = $derived(TEXT_MORPH_ENTER_CLASS[enter] ?? 'enter-scale');
	const springClass = $derived(spring ? TEXT_MORPH_SPRING_CLASS[spring] : undefined);

	setTextMorphContext({
		animClass: () => animClass,
		enterClass: () => enterClass,
		springClass: () => springClass
	});
</script>

<svelte:element
	this={as}
	{id}
	bind:this={ref}
	data-slot="text-morph"
	data-unit={unit}
	data-enter={enter}
	data-animated={animated}
	class={['row', 'wmin0', 'min0', className]}
	{@attach cssVars(() => ({ '--stagger': `${stagger}ms` }))}
	{...restProps}
>
	<span class="sr-only">{text}</span>
	{#each segments as glyph, index (`${index}-${glyph}`)}
		<TextMorphSegment text={glyph} {index} />
	{/each}
</svelte:element>
