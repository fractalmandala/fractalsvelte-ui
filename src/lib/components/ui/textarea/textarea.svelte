<script lang="ts">
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends HTMLTextareaAttributes, StylePropsFor<'textarea'> {
		value?: string;
		invalid?: boolean;
		fieldClass?: string;
	}

	let {
		value = $bindable(''),
		invalid = false,
		fieldClass,
		class: className,
		...rest
	}: Props = $props();

	const resolved = $derived(
		resolveStyle('textarea', rest, {
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<span class={['field border bg-input px-xs', s.surface, fieldClass]} data-shape={s.shape}>
	<textarea
		{...resolved.attrs}
		bind:value
		class={['textarea wfull', s.textColor, className]}
		data-text-size={s.textSize}
		aria-invalid={invalid ? 'true' : undefined}
	></textarea>
</span>
