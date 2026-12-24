<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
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
	import { setSplitButtonContext } from './context.js';

	export interface SplitButtonRootProps {
		open?: boolean;
		dir?: 'ltr' | 'rtl';
		onOpenChange?: (open: boolean) => void;
		onOpenChangeComplete?: (open: boolean) => void;
		variant?: Variant;
		size?: Size;
		shape?: ControlShape;
		tone?: Tone;
		pad?: Pad;
		gap?: Gap;
		textSize?: TextSize;
		textColor?: TextColor;
		disabled?: boolean;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		open = $bindable(false),
		dir = 'ltr',
		onOpenChange,
		onOpenChangeComplete,
		variant = 'primary',
		size,
		shape = 'modern',
		tone,
		pad,
		gap,
		textSize,
		textColor,
		disabled = false,
		class: className,
		children
	}: SplitButtonRootProps = $props();

	setSplitButtonContext({
		variant: () => variant,
		size: () => size,
		shape: () => shape,
		tone: () => tone,
		pad: () => pad,
		gap: () => gap,
		textSize: () => textSize,
		textColor: () => textColor,
		disabled: () => disabled
	});
</script>

<Menu.Root bind:open {dir} {onOpenChange} {onOpenChangeComplete}>
	<div
		role="group"
		data-slot="split-button"
		data-disabled={disabled ? '' : undefined}
		class={['split-button overflow-hidden', shape, className]}
	>
		{@render children?.()}
	</div>
</Menu.Root>
