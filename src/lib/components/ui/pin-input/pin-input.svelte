<script lang="ts">
	import { PinInput as BitsPinInput } from 'bits-ui';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'pin-input'> {
		value?: string;
		length?: number;
		disabled?: boolean;
		label: string;
		onComplete?: (value: string) => void;
		class?: string;
	}

	let { value = $bindable(''), length = 4, disabled = false, label, onComplete, class: className, ...rest }: Props =
		$props();

	const resolved = $derived(
		resolveStyle('pin-input', rest, {
			size: 'h-lg',
			shape: 'mincurved',
			gap: 'gap-xs',
			textSize: 'text-md'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsPinInput.Root
	bind:value
	maxlength={length}
	{disabled}
	{onComplete}
	aria-label={label}
	class={['row', s.gap, className]}
>
	{#snippet children({ cells })}
		{#each cells as cell, index (index)}
			<BitsPinInput.Cell
				{cell}
				data-pin-cell
				data-size={s.size}
				data-shape={s.shape}
				data-text-size={s.textSize}
				class={['field border bg-input row xcenter ycenter tabular-nums', s.surface, s.textColor]}
			/>
		{/each}
	{/snippet}
</BitsPinInput.Root>
