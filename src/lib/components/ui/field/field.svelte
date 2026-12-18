<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLAttributes<HTMLDivElement>, StylePropsFor<'field'> {
		id: string;
		label: string;
		description?: string;
		error?: string;
		children?: Snippet;
	}

	let { id, label, description, error, class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('field', rest, {
			gap: 'gap-sm',
			textSize: 'text-sm',
			textColor: 'text-primary'
		})
	);
	const s = $derived(resolved.style);
</script>

<div {...resolved.attrs} class={['box ta-l', s.gap, className]}>
	<label for={id} class={['weight-500', s.textColor]} data-text-size={s.textSize}>{label}</label>
	{@render children?.()}
	{#if error}
		<p class="text-danger" data-text-size="text-xs" role="alert">{error}</p>
	{:else if description}
		<p class="text-muted" data-text-size="text-xs">{description}</p>
	{/if}
</div>
