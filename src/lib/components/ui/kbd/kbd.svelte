<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLAttributes<HTMLElement>, StylePropsFor<'kbd'> {
		children?: Snippet;
	}

	let { class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('kbd', rest, {
			size: 'h-sm',
			shape: 'mincurved',
			surface: 'paneled',
			textSize: 'text-xs'
		})
	);
	const s = $derived(resolved.style);
</script>

<kbd
	{...resolved.attrs}
	data-variant={s.variant}
	data-size={s.size}
	data-shape={s.shape}
	data-text-size={s.textSize}
	class={['row xcenter ycenter px-xs', s.surface, s.pad, s.textColor, className]}
>
	{@render children?.()}
</kbd>
