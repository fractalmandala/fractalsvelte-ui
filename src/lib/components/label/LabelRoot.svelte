<script lang="ts">
	import { Label as BitsLabel, type LabelRootProps as BitsLabelRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface LabelRootProps extends Omit<BitsLabelRootProps, 'class'> {
		textSize?: TextSize;
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textSize = 'text-sm',
		textColor = 'text-primary',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: LabelRootProps = $props();
</script>

<BitsLabel.Root
	bind:ref
	data-slot="label"
	data-text-size={textSize}
	class={['row ycenter gap-sm weight-500 select-none wmax', textColor, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsLabel.Root>
