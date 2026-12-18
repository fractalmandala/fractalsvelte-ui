<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck } from '@fractaldesign/icons/lucide';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'checkbox'> {
		checked?: boolean;
		label?: string;
		disabled?: boolean;
		id?: string;
		class?: string;
	}

	let { checked = $bindable(false), label, disabled = false, id, class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('checkbox', rest, {
			size: 'h-md',
			shape: 'mincurved',
			gap: 'gap-sm',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<label
	class={['row ycenter', s.gap, s.textColor, className]}
	data-text-size={s.textSize}
	data-disabled={disabled ? '' : undefined}
>
	<span class="checkbox-box" data-size={s.size} data-shape={s.shape}>
		<input {id} type="checkbox" bind:checked {disabled} />
		{#if checked}<Icon icon={luCheck} />{/if}
	</span>
	{#if label}<span>{label}</span>{/if}
</label>
