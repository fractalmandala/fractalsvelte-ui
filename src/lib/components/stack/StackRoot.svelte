<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Align, Gap, Orientation, Pad, TextSize } from '../../tokens.js';

	export type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around';

	export interface StackRootProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		orientation?: Orientation;
		gap?: Gap;
		align?: Align;
		justify?: StackJustify;
		wrap?: boolean;
		pad?: Pad;
		textSize?: TextSize;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		orientation = 'vertical',
		gap = 'gap-md',
		align,
		justify,
		wrap = false,
		pad,
		textSize = 'text-md',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: StackRootProps = $props();

	const ALIGN_VERTICAL: Record<Align, string> = { start: 'xleft', center: 'xcenter', end: 'xright' };
	const ALIGN_HORIZONTAL: Record<Align, string> = { start: 'ytop', center: 'ycenter', end: 'ybot' };
	const JUSTIFY_VERTICAL: Record<StackJustify, string> = { start: 'ytop', center: 'ycenter', end: 'ybot', between: 'ybetween', around: 'yaround' };
	const JUSTIFY_HORIZONTAL: Record<StackJustify, string> = { start: 'xleft', center: 'xcenter', end: 'xright', between: 'xbetween', around: 'xaround' };

	const alignClass = $derived(align ? (orientation === 'horizontal' ? ALIGN_HORIZONTAL : ALIGN_VERTICAL)[align] : '');
	const justifyClass = $derived(justify ? (orientation === 'horizontal' ? JUSTIFY_HORIZONTAL : JUSTIFY_VERTICAL)[justify] : '');
</script>

<div
	bind:this={ref}
	data-slot="stack"
	data-orientation={orientation}
	class={[orientation === 'horizontal' ? 'row' : 'box', 'wfull', 'min0', gap, alignClass, justifyClass, wrap ? 'wrap' : '', pad, textSize, className]}
	{...restProps}
>
	{@render children?.()}
</div>
