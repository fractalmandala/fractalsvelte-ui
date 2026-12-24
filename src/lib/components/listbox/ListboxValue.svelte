<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useListboxContext } from './context.js';

	export interface ListboxValueState {
		values: string[];
		labels: string[];
		empty: boolean;
	}

	export interface ListboxValueProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children'> {
		placeholder?: string;
		separator?: string;
		max?: number;
		moreLabel?: (hidden: number) => string;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet<[ListboxValueState]>;
	}

	let {
		placeholder,
		separator = ', ',
		max,
		moreLabel = (hidden: number) => `+${hidden}`,
		textSize = 'text-sm',
		textColor = 'text-primary',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ListboxValueProps = $props();

	const listbox = useListboxContext();

	const values = $derived(listbox.values());
	const labels = $derived(listbox.selectedLabels());
	const shown = $derived(
		max !== undefined && max >= 0 ? labels.slice(0, max) : labels
	);
	const hidden = $derived(labels.length - shown.length);
	const state = $derived<ListboxValueState>({ values, labels, empty: values.length === 0 });
	const text = $derived(
		[...shown, ...(hidden > 0 ? [moreLabel(hidden)] : [])].join(separator)
	);
</script>

<span
	bind:this={ref}
	role="presentation"
	data-slot="listbox-value"
	data-empty={state.empty || undefined}
	class={['truncate', textSize, state.empty ? 'text-muted' : textColor, className]}
	{...restProps}
>
	{#if children}
		{@render children(state)}
	{:else if state.empty}
		{placeholder ?? ''}
	{:else}
		{text}
	{/if}
</span>
