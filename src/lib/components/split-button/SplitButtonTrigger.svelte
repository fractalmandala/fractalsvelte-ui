<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronDown } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import type {
		ControlShape,
		Gap,
		Pad,
		Size,
		TextColor,
		TextSize,
		Tone,
		Variant
	} from '../../tokens.js';
	import { Menu } from '../menu/index.js';
	import { useSplitButtonContext } from './context.js';

	export interface SplitButtonTriggerProps {
		label?: string;
		variant?: Variant;
		size?: Size;
		shape?: ControlShape;
		tone?: Tone;
		pad?: Pad;
		gap?: Gap;
		textSize?: TextSize;
		textColor?: TextColor;
		iconOnly?: boolean;
		type?: HTMLButtonAttributes['type'];
		disabled?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label = 'Open menu',
		variant,
		size,
		shape,
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = true,
		type = 'button',
		disabled,
		ref = $bindable(null),
		class: className,
		children
	}: SplitButtonTriggerProps = $props();

	const visuals = useSplitButtonContext();
	const groupDisabled = $derived(disabled ?? visuals.disabled());
</script>

<Menu.Trigger
	{type}
	disabled={groupDisabled}
	bind:ref
	aria-label={children ? undefined : label}
	variant={variant ?? visuals.variant()}
	size={size ?? visuals.size()}
	shape={shape ?? visuals.shape()}
	tone={tone ?? visuals.tone()}
	pad={pad ?? visuals.pad()}
	gap={gap ?? visuals.gap()}
	textSize={textSize ?? visuals.textSize()}
	textColor={textColor ?? visuals.textColor()}
	{iconOnly}
	class={['shrink-0', className]}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luChevronDown} size={15} />
	{/if}
</Menu.Trigger>
