<script lang="ts">
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'switch'> {
		checked?: boolean;
		label?: string;
		disabled?: boolean;
		id?: string;
		class?: string;
	}

	let { checked = $bindable(false), label, disabled = false, id, class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('switch', rest, {
			size: 'h-md',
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
	<span class="switch-box" data-size={s.size} data-shape={s.shape}>
		<input {id} type="checkbox" role="switch" bind:checked {disabled} />
		<span class="switch-thumb"></span>
	</span>
	{#if label}<span>{label}</span>{/if}
</label>
