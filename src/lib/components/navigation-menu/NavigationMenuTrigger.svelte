<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronDown } from '@fractaldesign/icons/lucide';
	import {
		NavigationMenu as BitsNavigationMenu,
		type NavigationMenuTriggerProps as BitsNavigationMenuTriggerProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface NavigationMenuTriggerProps
		extends Omit<BitsNavigationMenuTriggerProps, 'class'>,
			Omit<ButtonVisualProps, 'pending'> {}

	let {
		variant = 'ghost',
		size = 'h-md',
		shape = 'mincurved',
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
	}: NavigationMenuTriggerProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

{#if child}
	<BitsNavigationMenu.Trigger
		{type}
		bind:ref
		data-slot="navigation-menu-trigger"
		class={classes}
		{...attrs}
		{...restProps}
		{child}
	>
		{@render children?.()}
	</BitsNavigationMenu.Trigger>
{:else}
	<BitsNavigationMenu.Trigger bind:ref {...restProps}>
		{#snippet child({ props })}
			{@const isOpen = props['data-state'] === 'open'}
			<button
				{type}
				{...props}
				data-slot="navigation-menu-trigger"
				class={classes}
				{...attrs}
			>
				<span>{@render children?.()}</span>
				<span
					class={['caret row xcenter ycenter text-muted shrink-0', isOpen && 'open']}
					aria-hidden="true"
				>
					<Icon icon={luChevronDown} size={14} />
				</span>
			</button>
		{/snippet}
	</BitsNavigationMenu.Trigger>
{/if}
