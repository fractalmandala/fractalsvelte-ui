<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLAttributes<HTMLSpanElement>, StylePropsFor<'badge'> {
		children?: Snippet;
	}

	let { class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('badge', rest, {
			variant: 'neutral',
			size: 'h-sm',
			shape: 'round',
			textSize: 'text-xs'
		})
	);
	const s = $derived(resolved.style);
</script>

<span
	{...resolved.attrs}
	data-variant={s.variant}
	data-size={s.size}
	data-shape={s.shape}
	data-tone={s.tone}
	data-text-size={s.textSize}
	class={['row xcenter ycenter inline-flex px-sm', s.surface, s.pad, s.gap, s.textColor, className]}
>
	{@render children?.()}
</span>
