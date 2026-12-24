<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';
	import { GRAPHS_DOT_CLASS, type GraphsLegendItem } from './graphs-tokens.js';

	export interface GraphsLegendProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'gap'> {
		items?: GraphsLegendItem[];
		gap?: Gap;
		label?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		items = [],
		gap = 'gap-md',
		label = 'Series legend',
		ref = $bindable(null),
		class: className,
		...restProps
	}: GraphsLegendProps = $props();
</script>

<div
	bind:this={ref}
	role="list"
	aria-label={label}
	data-slot="graphs-legend"
	class={['row', 'wrap', 'ycenter', gap, 'wfull', 'min0', className]}
	{...restProps}
>
	{#each items as item, index (`${item.label}:${index}`)}
		<span class="row xcenter ycenter gap-xs min0" role="listitem">
			<span
				class={['dot', item.tone ? GRAPHS_DOT_CLASS[item.tone] : 'text-primary']}
				aria-hidden="true"
			></span>
			<span class="text-xs text-secondary truncate">{item.label}</span>
		</span>
	{/each}
</div>
