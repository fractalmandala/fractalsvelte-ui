<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export type AspectRatioFrame = '16-9' | '4-3' | '1-1';

	interface Props extends HTMLAttributes<HTMLDivElement>, StylePropsFor<'aspect-ratio'> {
		ratio?: AspectRatioFrame;
		children?: Snippet;
	}

	let { ratio = '16-9', class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('aspect-ratio', rest, {
			surface: 'outlined',
			shape: 'mincurved'
		})
	);
	const s = $derived(resolved.style);
</script>

<div
	{...resolved.attrs}
	data-shape={s.shape}
	class={[`frame-${ratio}`, 'row xcenter ycenter wfull bg-surface', s.surface, s.pad, className]}
>
	{@render children?.()}
</div>
