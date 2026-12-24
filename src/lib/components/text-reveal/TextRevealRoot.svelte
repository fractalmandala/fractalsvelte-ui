<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import type { Gap } from '../../tokens.js';
	import { setTextRevealContext } from './context.js';
	import TextRevealLine from './TextRevealLine.svelte';
	import {
		TEXT_REVEAL_DEFAULT_GAP,
		TEXT_REVEAL_DEFAULT_STAGGER,
		TEXT_REVEAL_ENTER_CLASS,
		textRevealLines,
		textRevealOffset,
		textRevealSegments,
		TEXT_REVEAL_SPRING_CLASS,
		type TextRevealEnter,
		type TextRevealSpring,
		type TextRevealTag,
		type TextRevealUnit
	} from './text-reveal-tokens.js';

	export interface TextRevealRootProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'style'> {
		text?: string;
		as?: TextRevealTag;
		unit?: TextRevealUnit;
		stagger?: number;
		enter?: TextRevealEnter;
		spring?: TextRevealSpring;
		clip?: boolean;
		gap?: Gap;
		id?: string;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		text = '',
		as = 'h2',
		unit = 'word',
		stagger = TEXT_REVEAL_DEFAULT_STAGGER,
		enter = 'edge-bottom',
		spring = 'slow',
		clip = true,
		gap = TEXT_REVEAL_DEFAULT_GAP,
		id,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TextRevealRootProps = $props();

	const lines = $derived(textRevealLines(text));
	const offsets = $derived.by(() => {
		const starts: number[] = [];
		let running = 0;
		for (const line of lines) {
			starts.push(running);
			running += textRevealOffset(line, unit);
		}
		return starts;
	});
	const enterClass = $derived(TEXT_REVEAL_ENTER_CLASS[enter] ?? 'enter-edge-bottom');
	const springClass = $derived(spring ? TEXT_REVEAL_SPRING_CLASS[spring] : undefined);
	const gapClass = $derived(gap === '' ? undefined : gap);

	setTextRevealContext({
		unit: () => unit,
		clip: () => clip,
		gapClass: () => gapClass,
		enterClass: () => enterClass,
		springClass: () => springClass
	});
</script>

<svelte:element
	this={as}
	{id}
	bind:this={ref}
	data-slot="text-reveal"
	data-unit={unit}
	data-enter={enter}
	class={['box', 'wmin0', 'min0', className]}
	{@attach cssVars(() => ({ '--stagger': `${stagger}ms` }))}
	{...restProps}
>
	<span class="sr-only">{text}</span>
	{#if children}
		{@render children()}
	{:else if text !== ''}
		{#each lines as line, lineIndex (lineIndex)}
			<TextRevealLine text={line} offset={offsets[lineIndex] ?? 0} />
		{/each}
	{/if}
</svelte:element>
