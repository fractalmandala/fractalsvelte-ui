<script lang="ts">
	import {
		RadioGroup as BitsRadioGroup,
		type RadioGroupRootProps as BitsRadioGroupRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface RadioGroupRootProps extends Omit<BitsRadioGroupRootProps, 'class'> {
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		value = $bindable(''),
		orientation = 'vertical',
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: RadioGroupRootProps = $props();
</script>

<BitsRadioGroup.Root
	bind:value
	{orientation}
	bind:ref
	data-slot="radio-group"
	class={[orientation === 'horizontal' ? 'row wrap' : 'box', gap, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsRadioGroup.Root>
