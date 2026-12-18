<script lang="ts">
	import type { HTMLProgressAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLProgressAttributes, StylePropsFor<'progress'> {
		value?: number;
		max?: number;
		label: string;
	}

	let { value = 0, max = 100, label, class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('progress', rest, {
			size: 'h-xs',
			shape: 'round'
		})
	);
	const s = $derived(resolved.style);
</script>

<progress
	{...resolved.attrs}
	{value}
	{max}
	aria-label={label}
	data-size={s.size}
	data-shape={s.shape}
	data-tone={s.tone}
	class={['progress', className]}
></progress>
