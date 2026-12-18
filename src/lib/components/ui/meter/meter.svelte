<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLAttributes<HTMLElement>, StylePropsFor<'meter'> {
		value: number;
		min?: number;
		max?: number;
		low?: number;
		high?: number;
		optimum?: number;
		label: string;
	}

	let { value, min = 0, max = 100, low, high, optimum, label, class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('meter', rest, {
			size: 'h-xs',
			shape: 'round'
		})
	);
	const s = $derived(resolved.style);
</script>

<meter
	{...resolved.attrs}
	{value}
	{min}
	{max}
	{low}
	{high}
	{optimum}
	aria-label={label}
	data-size={s.size}
	data-shape={s.shape}
	class={['meter', className]}
></meter>
