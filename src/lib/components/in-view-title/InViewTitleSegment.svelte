<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import { useInViewTitleContext } from './context.js';
	import { IN_VIEW_NBSP, inViewRevealStateClass } from './in-view-title-tokens.js';

	export interface InViewTitleSegmentProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children' | 'style'> {
		text?: string;
		index?: number;
		inView?: boolean;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
	}

	let {
		text = '',
		index = 0,
		inView,
		ref = $bindable(null),
		class: className,
		...restProps
	}: InViewTitleSegmentProps = $props();

	const view = useInViewTitleContext();
	const settled = $derived(inView ?? view.inView());
	const glyph = $derived(text === ' ' ? IN_VIEW_NBSP : text);
</script>

<span
	bind:this={ref}
	aria-hidden="true"
	data-slot="in-view-title-segment"
	data-index={index}
	class={[
		view.block() ? 'block' : 'inline-block',
		'wmin0',
		'min0',
		view.clip() ? 'overflow-hidden' : 'overflow-visible',
		className
	]}
	{@attach cssVars(() => ({ '--i': String(index) }))}
	{...restProps}
><span
	class={[
		view.block() ? 'block' : 'inline-block',
		'wmin0',
		inViewRevealStateClass(view.mode(), settled),
		view.enterClass(),
		view.springClass(),
		view.trackingClass()
	]}>{glyph}</span></span>
