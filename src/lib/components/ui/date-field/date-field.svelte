<script lang="ts">
	import { DateField as BitsDateField } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'date-field'> {
		value?: DateValue;
		placeholder?: DateValue;
		minValue?: DateValue;
		maxValue?: DateValue;
		disabled?: boolean;
		label: string;
		class?: string;
	}

	let {
		value = $bindable(),
		placeholder,
		minValue,
		maxValue,
		disabled = false,
		label,
		class: className,
		...rest
	}: Props = $props();

	const resolved = $derived(
		resolveStyle('date-field', rest, {
			gap: 'gap-sm',
			size: 'h-bs',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<div class={['box ta-l', s.gap, className]}>
	<BitsDateField.Root bind:value={value as DateValue} {placeholder} {minValue} {maxValue} {disabled}>
		<BitsDateField.Label class={['weight-500', s.textColor]} data-text-size={s.textSize}>
			{label}
		</BitsDateField.Label>
		<BitsDateField.Input
			class={['field border bg-input px-xs row ycenter', s.surface, s.textColor]}
			data-size={s.size}
			data-shape={s.shape}
			data-text-size={s.textSize}
		>
			{#snippet children({ segments })}
				{#each segments as segment, index (index)}
					<BitsDateField.Segment part={segment.part}>{segment.value}</BitsDateField.Segment>
				{/each}
			{/snippet}
		</BitsDateField.Input>
	</BitsDateField.Root>
</div>
