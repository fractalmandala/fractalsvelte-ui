<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronsUpDown } from '@fractaldesign/icons/lucide';
	import {
		Select as BitsSelect,
		type SelectTriggerProps as BitsSelectTriggerProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface SelectTriggerProps
		extends Omit<BitsSelectTriggerProps, 'class'>,
			Omit<ButtonVisualProps, 'pending'> {}

	let {
		variant = 'outline',
		size,
		shape,
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = false,
		type = 'button',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: SelectTriggerProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

{#if child}
	<BitsSelect.Trigger
		{type}
		bind:ref
		data-slot="select-trigger"
		class={[!iconOnly && 'xbetween', classes]}
		{...attrs}
		{...restProps}
		{child}
	>
		{@render children?.()}
	</BitsSelect.Trigger>
{:else}
	<BitsSelect.Trigger
		{type}
		bind:ref
		data-slot="select-trigger"
		class={[!iconOnly && 'xbetween', classes]}
		{...attrs}
		{...restProps}
	>
		<span class="row ycenter gap-sm min0">
			{@render children?.()}
		</span>
		{#if !iconOnly}
			<Icon icon={luChevronsUpDown} size={15} class="text-muted shrink-0" />
		{/if}
	</BitsSelect.Trigger>
{/if}
