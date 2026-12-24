<script lang="ts">
	import type { ClassValue, HTMLInputAttributes } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';
	import { isValidHexColor, normalizeHexColor } from './color-utils.js';
	import { getColorPickerContext } from './context.js';

	export interface ColorPickerInputProps extends Omit<HTMLInputAttributes, 'class' | 'size' | 'value'> {
		size?: Size;
		shape?: ControlShape;
		label?: string;
		fieldClass?: ClassValue;
		ref?: HTMLInputElement | null;
		class?: ClassValue;
	}

	let {
		size,
		shape,
		label = 'Hex colour',
		fieldClass,
		ref = $bindable(null),
		class: className,
		...restProps
	}: ColorPickerInputProps = $props();

	const picker = getColorPickerContext();

	const resolvedSize = $derived(size ?? picker.size());
	const resolvedShape = $derived(shape ?? picker.shape());

	let text = $state(picker.value());
	let focused = $state(false);

	const valid = $derived(isValidHexColor(text));

	$effect(() => {
		const current = picker.value();
		if (!focused) text = current;
	});

	function commit(): void {
		const normalized = normalizeHexColor(text);
		if (normalized) {
			picker.setValue(normalized);
			text = normalized;
		} else {
			text = picker.value();
		}
	}
</script>

<span
	data-slot="color-picker-field"
	data-size={resolvedSize}
	data-shape={resolvedShape}
	class={['field row ycenter border bg-input px-sm wfull min0', fieldClass]}
>
	<input
		bind:this={ref}
		type="text"
		value={text}
		aria-label={label}
		placeholder="#000000"
		maxlength={7}
		pattern="#?[0-9a-fA-F]{6}"
		spellcheck="false"
		autocapitalize="none"
		autocomplete="off"
		aria-invalid={valid ? undefined : 'true'}
		oninput={(event) => {
			text = event.currentTarget.value;
			const normalized = normalizeHexColor(text);
			if (normalized) picker.setValue(normalized);
		}
		}
		onfocus={() => (focused = true)}
		onblur={() => {
			focused = false;
			commit();
		}
		}
		onkeydown={(event) => {
			if (event.key === 'Enter') commit();
		}
		}
		class={['input wfull hfull min0 font-mono text-sm text-primary', className]}
		{...restProps}
	/>
</span>
