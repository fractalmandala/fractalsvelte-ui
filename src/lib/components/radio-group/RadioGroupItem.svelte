<script lang="ts">
	import {
		RadioGroup as BitsRadioGroup,
		type RadioGroupItemProps as BitsRadioGroupItemProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Size } from '../../tokens.js';

	export interface RadioGroupItemProps extends Omit<BitsRadioGroupItemProps, 'class'> {
		size?: Size;
		class?: ClassValue;
	}

	let {
		size = 'h-md',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: RadioGroupItemProps = $props();
</script>

{#if child}
	<BitsRadioGroup.Item
		bind:ref
		data-slot="radio-group-item"
		data-size={size}
		{...restProps}
		{child}
		{children}
	/>
{:else}
	<BitsRadioGroup.Item bind:ref {...restProps}>
		{#snippet child({ props, checked: isChecked })}
			<button
				{...props}
				data-slot="radio-group-item"
				data-size={size}
				data-variant={isChecked ? 'themed' : 'outline'}
				class={[
					'bare row xcenter ycenter square round pad-xs shrink-0 focus-ring pointer press spring spring-stiff',
					!isChecked && 'bg-input',
					className
				]}
			>
				{#if children}
					{@render children({ checked: isChecked })}
				{:else if isChecked}
					<span class="block full round bg-white pointer-none"></span>
				{/if}
			</button>
		{/snippet}
	</BitsRadioGroup.Item>
{/if}
