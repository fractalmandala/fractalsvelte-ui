<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends Omit<HTMLInputAttributes, 'size'>, StylePropsFor<'input'> {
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
		resolveStyle('input', rest, {
			size: 'h-bs',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<span
	class={['field border bg-input px-xs', s.surface, fieldClass]}
	data-variant={s.variant}
	data-size={s.size}
	data-shape={s.shape}
>
	<input
		{...resolved.attrs}
		bind:value
		class={['input wfull hfull', s.textColor, className]}
		data-text-size={s.textSize}
		aria-invalid={invalid ? 'true' : undefined}
	/>
</span>
