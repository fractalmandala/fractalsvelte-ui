<script lang="ts">
	import { Dialog as BitsDialog, type DialogTriggerProps as BitsDialogTriggerProps } from 'bits-ui';
	import { Icon } from '@fractaldesign/icons';
	import { luMenu } from '@fractaldesign/icons/lucide';
	import type { ClassValue } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface MobileNavTriggerProps
		extends Omit<BitsDialogTriggerProps, 'class' | 'label'>,
			Omit<ButtonVisualProps, 'pending' | 'class'> {
		label?: string;
		class?: ClassValue;
	}

	let {
		variant = 'outline',
		size,
		shape,
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = true,
		type = 'button',
		label = 'Open navigation',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MobileNavTriggerProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsDialog.Trigger
	{type}
	bind:ref
	aria-label={children ? undefined : label}
	data-slot="mobile-nav-trigger"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luMenu} />
	{/if}
</BitsDialog.Trigger>
