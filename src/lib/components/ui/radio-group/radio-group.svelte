<script lang="ts">
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface RadioOption {
		value: string;
		label: string;
		disabled?: boolean;
	}

	interface Props extends StylePropsFor<'radio-group'> {
		items: RadioOption[];
		value?: string;
		name: string;
		label?: string;
		disabled?: boolean;
		class?: string;
	}

	let { items, value = $bindable(''), name, label, disabled = false, class: className, ...rest }: Props =
		$props();

	const resolved = $derived(
		resolveStyle('radio-group', rest, {
			gap: 'gap-sm',
			size: 'h-md',
			shape: 'round',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<div class={['box', s.gap, className]} role="radiogroup" aria-label={label}>
	{#each items as item (item.value)}
		<label
			class={['row ycenter gap-sm', s.textColor]}
			data-text-size={s.textSize}
			data-disabled={disabled || item.disabled ? '' : undefined}
		>
			<span class="radio-box" data-size={s.size} data-shape={s.shape}>
				<input
					type="radio"
					{name}
					value={item.value}
					bind:group={value}
					disabled={disabled || item.disabled}
				/>
			</span>
			<span>{item.label}</span>
		</label>
	{/each}
</div>
