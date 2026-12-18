<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLLabelAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLLabelAttributes, StylePropsFor<'label'> {
		children?: Snippet;
	}

	let { class: className, children, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('label', rest, {
			textSize: 'text-sm',
			textColor: 'text-primary'
		})
	);
	const s = $derived(resolved.style);
</script>

<label {...resolved.attrs} data-text-size={s.textSize} class={['weight-500 ta-l', s.textColor, className]}>
	{@render children?.()}
</label>
