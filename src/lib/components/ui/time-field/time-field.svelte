<script lang="ts">
	import { TimeField as BitsTimeField } from 'bits-ui';
	import type { Time } from '@internationalized/date';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'time-field'> {
		value?: Time;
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
		resolveStyle('time-field', rest, {
			gap: 'gap-sm',
			size: 'h-bs',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<div class={['box ta-l', s.gap, className]}>
	<BitsTimeField.Root bind:value={value as Time} {minValue} {maxValue} {disabled}>
		<BitsTimeField.Label class={['weight-500', s.textColor]} data-text-size={s.textSize}>
			{label}
		</BitsTimeField.Label>
		<BitsTimeField.Input
			class={['field border bg-input px-xs row ycenter', s.surface, s.textColor]}
			data-size={s.size}
			data-shape={s.shape}
			data-text-size={s.textSize}
		>
			{#snippet children({ segments })}
				{#each segments as segment, index (index)}
					<BitsTimeField.Segment part={segment.part}>{segment.value}</BitsTimeField.Segment>
				{/each}
			{/snippet}
		</BitsTimeField.Input>
	</BitsTimeField.Root>
</div>
