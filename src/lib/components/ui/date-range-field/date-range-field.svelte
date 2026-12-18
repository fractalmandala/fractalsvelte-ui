<script lang="ts">
	import { DateRangeField as BitsDateRangeField } from 'bits-ui';
	import type { DateRange } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'date-range-field'> {
		value?: DateRange;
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
		resolveStyle('date-range-field', rest, {
			gap: 'gap-sm',
			size: 'h-bs',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<div class={['box ta-l', s.gap, className]}>
	<BitsDateRangeField.Root bind:value {placeholder} {minValue} {maxValue} {disabled}>
		<BitsDateRangeField.Label class={['weight-500', s.textColor]} data-text-size={s.textSize}>
			{label}
		</BitsDateRangeField.Label>
		<div class="row ycenter gap-xs">
			<BitsDateRangeField.Input
				type="start"
				class={['field border bg-input px-xs row ycenter', s.surface, s.textColor]}
				data-size={s.size}
				data-shape={s.shape}
				data-text-size={s.textSize}
			>
				{#snippet children({ segments })}
					{#each segments as segment, index (index)}
						<BitsDateRangeField.Segment part={segment.part}>{segment.value}</BitsDateRangeField.Segment>
					{/each}
				{/snippet}
			</BitsDateRangeField.Input>
			<span class="text-muted" aria-hidden="true">–</span>
			<BitsDateRangeField.Input
				type="end"
				class={['field border bg-input px-xs row ycenter', s.surface, s.textColor]}
				data-size={s.size}
				data-shape={s.shape}
				data-text-size={s.textSize}
			>
				{#snippet children({ segments })}
					{#each segments as segment, index (index)}
						<BitsDateRangeField.Segment part={segment.part}>{segment.value}</BitsDateRangeField.Segment>
					{/each}
				{/snippet}
			</BitsDateRangeField.Input>
		</div>
	</BitsDateRangeField.Root>
</div>
