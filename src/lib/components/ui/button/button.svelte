<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLButtonAttributes, StylePropsFor<'button'> {
		children?: Snippet;
	}

	let { type = 'button', class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('button', rest, {
			variant: 'primary',
			size: 'h-lg',
			shape: 'modern',
			textSize: 'text-sm',
			gap: 'gap-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<button
	{...resolved.attrs}
	{type}
	data-variant={s.variant}
	data-size={s.size}
	data-shape={s.shape}
	data-tone={s.tone}
	data-text-size={s.textSize}
	class={['row xcenter ycenter px-md pointer focus-ring', s.surface, s.pad, s.gap, s.textColor, className]}
>
	{@render children?.()}
</button>
