<script lang="ts">
	import { TimeRangeField as BitsTimeRangeField } from 'bits-ui';
	import type { TimeRange } from 'bits-ui';
	import type { Time } from '@internationalized/date';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'time-range-field'> {
		value?: TimeRange<Time>;
		minValue?: Time;
		maxValue?: Time;
		disabled?: boolean;
		label: string;
		class?: string;
	}

	let {
		value = $bindable(),
		minValue,
		maxValue,
		disabled = false,
		label,
		class: className,
		...rest
	}: Props = $props();

	const resolved = $derived(
		resolveStyle('time-range-field', rest, {
			gap: 'gap-sm',
			size: 'h-bs',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<div class={['box ta-l', s.gap, className]}>
	<BitsTimeRangeField.Root bind:value {minValue} {maxValue} {disabled}>
		<BitsTimeRangeField.Label class={['weight-500', s.textColor]} data-text-size={s.textSize}>
			{label}
		</BitsTimeRangeField.Label>
		<div class="row ycenter gap-xs">
			<BitsTimeRangeField.Input
				type="start"
				class={['field border bg-input px-xs row ycenter', s.surface, s.textColor]}
				data-size={s.size}
				data-shape={s.shape}
				data-text-size={s.textSize}
			>
				{#snippet children({ segments })}
					{#each segments as segment, index (index)}
						<BitsTimeRangeField.Segment part={segment.part}>{segment.value}</BitsTimeRangeField.Segment>
					{/each}
				{/snippet}
			</BitsTimeRangeField.Input>
			<span class="text-muted" aria-hidden="true">–</span>
			<BitsTimeRangeField.Input
				type="end"
				class={['field border bg-input px-xs row ycenter', s.surface, s.textColor]}
				data-size={s.size}
				data-shape={s.shape}
				data-text-size={s.textSize}
			>
				{#snippet children({ segments })}
					{#each segments as segment, index (index)}
						<BitsTimeRangeField.Segment part={segment.part}>{segment.value}</BitsTimeRangeField.Segment>
					{/each}
				{/snippet}
			</BitsTimeRangeField.Input>
		</div>
	</BitsTimeRangeField.Root>
</div>
