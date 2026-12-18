<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLAttributes<HTMLDivElement>, StylePropsFor<'skeleton'> {}

	let { class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('skeleton', rest, {
			size: 'h-md',
			shape: 'mincurved'
		})
	);
	const s = $derived(resolved.style);
</script>

<div
	{...resolved.attrs}
	aria-hidden="true"
	data-variant={s.variant ?? 'neutral'}
	data-size={s.size}
	data-shape={s.shape}
	class={['anim-pulse', s.surface, className]}
></div>
