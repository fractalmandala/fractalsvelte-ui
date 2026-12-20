<script lang="ts">
	import { Tabs as BitsTabs, type TabsTriggerProps as BitsTabsTriggerProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size, TextSize } from '../../tokens.js';

	export interface TabsTriggerProps extends Omit<BitsTabsTriggerProps, 'class'> {
		size?: Size;
		shape?: ControlShape;
		textSize?: TextSize;
		class?: ClassValue;
	}

	let {
		size = 'h-bs',
		shape = 'mincurved',
		textSize = 'text-sm',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: TabsTriggerProps = $props();
</script>

<BitsTabs.Trigger
	bind:ref
	data-slot="tabs-trigger"
	data-variant="ghost"
	data-size={size}
	data-shape={shape}
	data-text-size={textSize}
	class={[
		'bare row xcenter ycenter px-md weight-500 select-none pointer focus-ring spring spring-stiff',
		className
	]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsTabs.Trigger>
