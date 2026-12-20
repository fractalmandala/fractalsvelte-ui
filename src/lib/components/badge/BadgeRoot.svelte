<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, InlineSurface, Size, TextColor, TextSize, Tone, Variant } from '../../tokens.js';

	export interface BadgeRootProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children'> {
		variant?: Variant;
		size?: Size;
		shape?: ControlShape;
		tone?: Tone;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		variant = 'neutral',
		size = 'h-sm',
		shape = 'round',
		tone,
		surface,
		textSize = 'text-xs',
		textColor,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: BadgeRootProps = $props();
</script>

<span
	bind:this={ref}
	data-slot="badge"
	data-variant={variant}
	data-size={size}
	data-shape={shape}
	data-tone={tone}
	data-text-size={textSize}
	class={['badge inline-flex row xcenter ycenter gap-xs px-sm weight-500 select-none', surface, textColor, className]}
	{...restProps}
>
	{@render children?.()}
</span>
