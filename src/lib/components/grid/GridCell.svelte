<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Pad } from '../../tokens.js';

	export type GridCellSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

	export interface GridCellProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		span?: GridCellSpan;
		grow?: boolean;
		pad?: Pad;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		span,
		grow = false,
		pad,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: GridCellProps = $props();

	const SPANS: Record<GridCellSpan, string> = {
		1: 'cspan-1',
		2: 'cspan-2',
		3: 'cspan-3',
		4: 'cspan-4',
		5: 'cspan-5',
		6: 'cspan-6',
		7: 'cspan-7',
		8: 'cspan-8',
		9: 'cspan-9',
		10: 'cspan-10',
		11: 'cspan-11',
		12: 'cspan-12'
	};

	const spanClass = $derived(span ? SPANS[span] : '');
</script>

<div
	bind:this={ref}
	data-slot="grid-cell"
	data-span={span}
	class={['min0', spanClass, grow ? 'grow' : '', pad, className]}
	{...restProps}
>
	{@render children?.()}
</div>
