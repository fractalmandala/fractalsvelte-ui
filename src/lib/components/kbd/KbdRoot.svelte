<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, InlineSurface, Size, TextColor, TextSize } from '../../tokens.js';

	export interface KbdRootProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		size?: Size;
		shape?: ControlShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		size = 'h-sm',
		shape = 'mincurved',
		surface = 'paneled',
		textSize = 'text-xs',
		textColor = 'text-secondary',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: KbdRootProps = $props();
</script>

<kbd
	bind:this={ref}
	data-slot="kbd"
	data-size={size}
	data-shape={shape}
	data-text-size={textSize}
	class={['kbd inline-flex row xcenter ycenter px-xs weight-500 select-none', surface, textColor, className]}
	{...restProps}
>
	{@render children?.()}
</kbd>
