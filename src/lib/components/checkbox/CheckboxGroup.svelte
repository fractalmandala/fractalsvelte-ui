<script lang="ts">
	import { Checkbox as BitsCheckbox, type CheckboxGroupProps as BitsCheckboxGroupProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap, Orientation } from '../../tokens.js';

	export interface CheckboxGroupProps extends Omit<BitsCheckboxGroupProps, 'class'> {
		orientation?: Orientation;
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		value = $bindable([]),
		orientation = 'vertical',
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CheckboxGroupProps = $props();
</script>

<BitsCheckbox.Group
	bind:value
	bind:ref
	data-slot="checkbox-group"
	data-orientation={orientation}
	class={[orientation === 'horizontal' ? 'row wrap' : 'box', gap, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCheckbox.Group>
