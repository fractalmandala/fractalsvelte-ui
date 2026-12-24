<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, InlineSurface, Size, TextColor, TextSize } from '../../tokens.js';

	export type CodeSurface = InlineSurface | 'state-hover' | 'state-selected';
	export type CodeBorder =
		'border' | 'border-subtle' | 'border-strong' | 'border-dashed' | 'border-none';

	export interface CodeRootProps extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		size?: Size;
		shape?: ControlShape;
		surface?: CodeSurface;
		border?: CodeBorder;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		size = 'h-sm',
		shape = 'mincurved',
		surface = 'state-hover',
		border = 'border-none',
		textSize = 'text-md',
		textColor,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: CodeRootProps = $props();
</script>

<code
	bind:this={ref}
	data-slot="code"
	data-size={size}
	data-shape={shape}
	data-surface={surface}
	data-border={border}
	data-text-size={textSize}
	class={[
		'inline-flex',
		'row',
		'ycenter',
		'gap-xs',
		'px-xs',
		'font-mono',
		'lh12',
		size,
		shape,
		surface,
		border,
		textSize,
		textColor,
		className
	]}
	{...restProps}
>
	{@render children?.()}
</code>
