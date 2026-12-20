<script lang="ts">
	import type { ClassValue, HTMLInputAttributes } from 'svelte/elements';
	import type { ControlShape, InlineSurface, Size, TextColor, TextSize } from '../../tokens.js';

	export interface InputRootProps extends Omit<HTMLInputAttributes, 'size' | 'class' | 'value'> {
		value?: string;
		invalid?: boolean;
		size?: Size;
		shape?: ControlShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		fieldClass?: ClassValue;
		ref?: HTMLInputElement | null;
		class?: ClassValue;
	}

	let {
		value = $bindable(''),
		invalid = false,
		size = 'h-lg',
		shape = 'mincurved',
		surface,
		textSize = 'text-sm',
		textColor = 'text-primary',
		fieldClass,
		ref = $bindable(null),
		class: className,
		...restProps
	}: InputRootProps = $props();
</script>

<span
	data-slot="input-field"
	data-size={size}
	data-shape={shape}
	class={['field border bg-input px-sm', surface, fieldClass]}
>
	<input
		bind:this={ref}
		bind:value
		data-slot="input"
		data-text-size={textSize}
		aria-invalid={invalid ? 'true' : undefined}
		class={['input wfull hfull', textColor, className]}
		{...restProps}
	/>
</span>
