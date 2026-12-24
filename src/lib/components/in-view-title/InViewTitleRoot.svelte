<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import { setInViewTitleContext } from './context.js';
	import { createInViewController } from './in-view-controller.svelte.js';
	import {
		IN_VIEW_DEFAULT_STAGGER,
		inViewLines,
		inViewWordGroups,
		inViewWords,
			IN_VIEW_SPRING_CLASS,
		IN_VIEW_VARIANT_PLANS,
		type InViewSpring,
		type InViewTag,
		type InViewTitleVariant
	} from './in-view-title-tokens.js';
	import InViewTitleSegment from './InViewTitleSegment.svelte';

	export interface InViewTitleRootProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'style'> {
		text?: string;
		variant?: InViewTitleVariant;
		as?: InViewTag;
		lines?: string[];
		once?: boolean;
		threshold?: number;
		stagger?: number;
		spring?: InViewSpring;
		id?: string;
		ref?: HTMLElement | null;
		class?: ClassValue;
	}

	let {
		text = '',
		variant = 'word',
		as = 'h2',
		lines,
		once = true,
		threshold = 0.25,
		stagger = IN_VIEW_DEFAULT_STAGGER,
		spring = 'slow',
		id,
		ref = $bindable(null),
		class: className,
		...restProps
	}: InViewTitleRootProps = $props();

	const view = createInViewController(() => ({ once, threshold, rootMargin: '0px' }));
	const inView = $derived(view.inView);
	const plan = $derived(IN_VIEW_VARIANT_PLANS[variant] ?? IN_VIEW_VARIANT_PLANS.word);
	const springClass = $derived(IN_VIEW_SPRING_CLASS[spring] ?? 'spring-slow');
	const stacked = $derived(plan.block);
	const lineSegments = $derived(plan.unit === 'line' ? inViewLines(text, lines) : []);
	const wordSegments = $derived(plan.unit === 'word' ? inViewWords(text) : []);
	const groups = $derived(plan.unit === 'letter' ? inViewWordGroups(text) : []);
	const groupOffsets = $derived.by(() => {
		const starts: number[] = [];
		let running = 0;
		for (const group of groups) {
			starts.push(running);
			running += group.length;
		}
		return starts;
	});

	setInViewTitleContext({
		inView: () => inView,
		mode: () => plan.mode,
		enterClass: () => plan.enterClass,
		springClass: () => springClass,
		clip: () => plan.clip,
		block: () => plan.block,
		trackingClass: () => plan.trackingClass
	});
</script>

<svelte:element
	this={as}
	{id}
	bind:this={ref}
	data-slot="in-view-title"
	data-variant={variant}
	data-in-view={inView}
	class={[
		'wmin0',
		'min0',
		stacked ? 'box' : 'row',
		stacked ? undefined : 'wrap',
		stacked ? undefined : plan.gapClass,
		plan.trackingClass,
		className
	]}
	{@attach view.attach()}
	{@attach cssVars(() => ({ '--stagger': `${stagger}ms` }))}
	{...restProps}
>
	<span class="sr-only">{text}</span>
	{#if plan.unit === 'line'}
		{#each lineSegments as line, index (`${index}-${line}`)}
			<InViewTitleSegment text={line} {index} />
		{/each}
	{:else if plan.unit === 'word'}
		{#each wordSegments as word, index (`${index}-${word}`)}
			<InViewTitleSegment text={word} {index} />
		{/each}
	{:else}
		{#each groups as group, groupIndex (`g-${groupIndex}-${group.join('')}`)}
			<span class={['row', 'wmin0', 'min0']} aria-hidden="true">
				{#each group as letter, letterIndex (`${letterIndex}-${letter}`)}
					<InViewTitleSegment text={letter} index={groupOffsets[groupIndex] + letterIndex} />
				{/each}
			</span>
		{/each}
	{/if}
</svelte:element>
