<script lang="ts">
	import type { ClassValue, HTMLTextareaAttributes } from 'svelte/elements';
	import type { ContainerShape, InlineSurface, TextColor, TextSize } from '../../tokens.js';

	export interface TextareaRootProps extends Omit<HTMLTextareaAttributes, 'class' | 'value'> {
		value?: string;
		invalid?: boolean;
		rows?: number;
		shape?: ContainerShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		fieldClass?: ClassValue;
		ref?: HTMLTextAreaElement | null;
		class?: ClassValue;
	}

	let {
		value = $bindable(''),
		invalid = false,
		rows = 4,
		shape = 'mincurved',
		surface,
		textSize = 'text-sm',
		textColor = 'text-primary',
		fieldClass,
		ref = $bindable(null),
		class: className,
		...restProps
	}: TextareaRootProps = $props();
</script>

<span
	data-slot="textarea-field"
	data-shape={shape}
	class={['field border bg-input px-sm py-sm', surface, fieldClass]}
>
	<textarea
		bind:this={ref}
		bind:value
		{rows}
		data-slot="textarea"
		data-text-size={textSize}
		aria-invalid={invalid ? 'true' : undefined}
		class={['input wfull', textColor, className]}
		{...restProps}
	></textarea>
</span>
