<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLAttributes<HTMLDivElement>, StylePropsFor<'alert'> {
		title?: string;
		children?: Snippet;
	}

	let { title, class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('alert', rest, {
			tone: 'neutral',
			shape: 'modern',
			pad: 'pad-md',
			gap: 'gap-xs',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<div
	{...resolved.attrs}
	role="alert"
	data-variant={s.variant}
	data-tone={s.tone}
	data-size={s.size}
	data-shape={s.shape}
	data-text-size={s.textSize}
	class={['box', s.surface, s.pad, s.gap, s.textColor, className]}
>
	{#if title}<strong class="weight-600">{title}</strong>{/if}
	<div>{@render children?.()}</div>
</div>
