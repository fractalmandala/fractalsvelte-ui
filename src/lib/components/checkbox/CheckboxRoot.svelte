<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck, luMinus } from '@fractaldesign/icons/lucide';
	import { Checkbox as BitsCheckbox, type CheckboxRootProps as BitsCheckboxRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';

	export interface CheckboxRootProps extends Omit<BitsCheckboxRootProps, 'class'> {
		size?: Size;
		shape?: ControlShape;
		class?: ClassValue;
	}

	let {
		size = 'h-md',
		shape = 'mincurved',
		checked = $bindable(false),
		indeterminate = $bindable(false),
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CheckboxRootProps = $props();

	const iconSize = $derived(size === 'h-sm' ? 11 : size === 'h-bs' ? 16 : 13);
</script>

{#if child}
	<BitsCheckbox.Root
		bind:ref
		bind:checked
		bind:indeterminate
		data-slot="checkbox"
		data-size={size}
		data-shape={shape}
		data-variant={checked || indeterminate ? 'themed' : 'outline'}
		{...restProps}
		{child}
		{children}
	/>
{:else}
	<BitsCheckbox.Root bind:ref bind:checked bind:indeterminate {...restProps}>
		{#snippet child({ props, checked: isChecked, indeterminate: isIndeterminate })}
			<button
				{...props}
				data-slot="checkbox"
				data-size={size}
				data-shape={shape}
				data-variant={isChecked || isIndeterminate ? 'themed' : 'outline'}
				class={[
					'bare row xcenter ycenter square shrink-0 focus-ring pointer press spring spring-stiff',
					!(isChecked || isIndeterminate) && 'bg-input',
					className
				]}
			>
				{#if children}
					{@render children({ checked: isChecked, indeterminate: isIndeterminate })}
				{:else if isIndeterminate}
					<Icon icon={luMinus} size={iconSize} />
				{:else if isChecked}
					<Icon icon={luCheck} size={iconSize} />
				{/if}
			</button>
		{/snippet}
	</BitsCheckbox.Root>
{/if}
