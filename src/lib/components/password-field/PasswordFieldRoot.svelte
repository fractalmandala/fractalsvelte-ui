<script lang="ts">
	import { setPasswordFieldContext } from './context.js';
	import PasswordFieldToggle from './PasswordFieldToggle.svelte';
	import type { ClassValue, HTMLInputAttributes } from 'svelte/elements';
	import type { ControlShape, InlineSurface, Size, TextColor, TextSize } from '../../tokens.js';

	export interface PasswordFieldRootProps
		extends Omit<HTMLInputAttributes, 'class' | 'value' | 'type' | 'size'> {
		value?: string;
		visible?: boolean;
		size?: Size;
		shape?: ControlShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		invalid?: boolean;
		disabled?: boolean;
		readonly?: boolean;
		required?: boolean;
		showToggle?: boolean;
		fieldClass?: ClassValue;
		ref?: HTMLInputElement | null;
		class?: ClassValue;
	}

	let {
		value = $bindable(''),
		visible = $bindable(false),
		size = 'h-lg',
		shape = 'mincurved',
		surface,
		textSize = 'text-sm',
		textColor = 'text-primary',
		invalid = false,
		disabled = false,
		readonly = false,
		required = false,
		showToggle = true,
		fieldClass,
		ref = $bindable(null),
		class: className,
		autocomplete = 'current-password',
		...restProps
	}: PasswordFieldRootProps = $props();

	let toggled = $state(false);

	function toggle() {
		visible = !visible;
		toggled = true;
	}

	setPasswordFieldContext({
		visible: () => visible,
		disabled: () => disabled,
		toggle
	});
</script>

<span
	data-slot="password-field"
	data-size={size}
	data-shape={shape}
	data-visible={toggled ? (visible ? 'shown' : 'hidden') : undefined}
	class={['field border bg-input px-sm row ycenter gap-xs wfull', surface, fieldClass]}
>
	<input
		bind:this={ref}
		bind:value
		type={visible ? 'text' : 'password'}
		{autocomplete}
		{disabled}
		{readonly}
		{required}
		data-slot="password-field-input"
		data-text-size={textSize}
		aria-invalid={invalid ? 'true' : undefined}
		class={['input wfull hfull min0', textColor, className]}
		{...restProps}
	/>
	{#if showToggle}
		<PasswordFieldToggle />
	{/if}
</span>
