<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		defaultContainerShape,
		type ContainerShape,
		type InlineSurface,
		type TextColor,
		type TextSize
	} from '../../tokens.js';

	export interface TableRootProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		surface?: InlineSurface;
		shape?: ContainerShape;
		striped?: boolean;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		surface = 'elevated',
		shape = defaultContainerShape,
		striped = false,
		textSize = 'text-md',
		textColor = 'text-primary',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TableRootProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="table"
	data-shape={shape}
	class={['box', 'wfull', 'min0', 'overflow-hidden', surface, textColor, className]}
	{...restProps}
>
	<table class={['data-table', 'wfull', striped && 'striped']} data-text-size={textSize}>
		{@render children?.()}
	</table>
</div>
