<script lang="ts">
	import {
		Command as BitsCommand,
		type CommandRootProps as BitsCommandRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import {
		resolveWidthClass,
		type ContainerShape,
		type InlineSurface,
		type Width
	} from '../../tokens.js';

	export interface CommandRootProps extends Omit<BitsCommandRootProps, 'class'> {
		surface?: InlineSurface;
		shape?: ContainerShape;
		width?: Width;
		class?: ClassValue;
	}

	let {
		value = $bindable(''),
		surface = 'elevated',
		shape = 'modern',
		width = 'width-md',
		label,
		shouldFilter = true,
		filter,
		loop = true,
		onValueChange,
		onStateChange,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CommandRootProps = $props();

	const widthClass = $derived(resolveWidthClass(width));
</script>

<BitsCommand.Root
	bind:value
	{label}
	{shouldFilter}
	{filter}
	{loop}
	{onValueChange}
	{onStateChange}
	bind:ref
	data-slot="command"
	data-shape={shape}
	class={['box overflow-hidden wfull ta-l', surface, widthClass, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCommand.Root>
