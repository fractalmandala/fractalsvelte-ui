<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLAttributes<HTMLElement>, StylePropsFor<'card'> {
		title?: string;
		description?: string;
		footer?: Snippet;
		children?: Snippet;
	}

	let { title, description, footer, class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('card', rest, {
			surface: 'elevated',
			shape: 'modern',
			pad: 'pad-lg',
			gap: 'gap-md',
			textColor: 'text-primary'
		})
	);
	const s = $derived(resolved.style);
</script>

<section
	{...resolved.attrs}
	data-variant={s.variant}
	data-size={s.size}
	data-shape={s.shape}
	data-tone={s.tone}
	data-text-size={s.textSize}
	class={[s.surface, 'box', s.pad, s.gap, s.textColor, className]}
>
	{#if title}<h3 class="card-title">{title}</h3>{/if}
	{#if description}<p class="card-desc text-secondary">{description}</p>{/if}
	{@render children?.()}
	{#if footer}<footer class="row gap-sm ycenter">{@render footer()}</footer>{/if}
</section>
