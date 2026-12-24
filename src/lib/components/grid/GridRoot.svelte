<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap, Pad, TextSize } from '../../tokens.js';

	export type GridCols = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

	export interface GridRootProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		cols?: GridCols;
		gap?: Gap;
		pad?: Pad;
		textSize?: TextSize;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		cols = 4,
		gap = 'gap-bs',
		pad,
		textSize = 'text-md',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: GridRootProps = $props();

	const TRACKS: Record<GridCols, string> = {
		1: 'grid-1',
		2: 'grid-2',
		3: 'grid-3',
		4: 'grid-4',
		5: 'grid-5',
		6: 'grid-6',
		7: 'grid-7',
		8: 'grid-8',
		9: 'grid-9',
		10: 'grid-10',
		11: 'grid-11',
		12: 'grid-12'
	};

	const colsClass = $derived(TRACKS[cols]);
</script>

<div
	bind:this={ref}
	data-slot="grid"
	data-cols={cols}
	class={['grid', 'wfull', 'min0', colsClass, gap, pad, textSize, className]}
	{...restProps}
>
	{@render children?.()}
</div>
