<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLAttributes<HTMLDivElement>, StylePropsFor<'scroll-area'> {
		label?: string;
		children?: Snippet;
	}

	let { label, class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('scroll-area', rest, {
			pad: 'pad-md',
			surface: 'outlined',
			shape: 'mincurved'
		})
	);
	const s = $derived(resolved.style);
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
	{...resolved.attrs}
	data-shape={s.shape}
	class={['scroll-menu scroll-thin', s.surface, s.pad, className]}
	role="region"
	aria-label={label}
	tabindex="0"
>
	{@render children?.()}
</div>
