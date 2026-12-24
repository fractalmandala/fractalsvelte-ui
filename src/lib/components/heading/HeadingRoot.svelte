<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
	export type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
	export type HeadingWeight =
		'weight-300' | 'weight-400' | 'weight-500' | 'weight-600' | 'weight-700' | 'weight-800';
	export type HeadingTextSize = TextSize | 'text-4xl' | 'text-5xl';
	export type HeadingTracking =
		'ls-tight-xl' | 'ls-tight-lg' | 'ls-tight-bs' | 'ls-wide-bs' | 'ls-wide-lg' | 'ls-wide-xl';

	export interface HeadingRootProps
		extends Omit<HTMLAttributes<HTMLHeadingElement>, 'class' | 'children'> {
		level?: HeadingLevel;
		size?: HeadingLevel;
		textSize?: HeadingTextSize;
		weight?: HeadingWeight;
		tracking?: HeadingTracking;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		level = 2,
		size,
		textSize,
		weight,
		tracking,
		textColor = 'text-primary',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: HeadingRootProps = $props();

	const TAGS: Record<HeadingLevel, HeadingTag> = {
		1: 'h1',
		2: 'h2',
		3: 'h3',
		4: 'h4',
		5: 'h5',
		6: 'h6'
	};

	const SCALE: Record<HeadingLevel, HeadingTextSize> = {
		1: 'text-4xl',
		2: 'text-3xl',
		3: 'text-2xl',
		4: 'text-xl',
		5: 'text-lg',
		6: 'text-md'
	};

	const WEIGHTS: Record<HeadingLevel, HeadingWeight> = {
		1: 'weight-800',
		2: 'weight-700',
		3: 'weight-700',
		4: 'weight-600',
		5: 'weight-600',
		6: 'weight-500'
	};

	const visualLevel = $derived(size ?? level);
	const tag = $derived(TAGS[level]);
	const sizeClass = $derived(textSize ?? SCALE[visualLevel]);
	const weightClass = $derived(weight ?? WEIGHTS[visualLevel]);
</script>

<svelte:element
	this={tag}
	bind:this={ref}
	data-slot="heading"
	data-level={level}
	data-visual-level={visualLevel}
	data-text-size={sizeClass}
	class={['lh12', sizeClass, weightClass, tracking, textColor, className]}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
