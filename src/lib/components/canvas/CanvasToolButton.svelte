<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luEraser, luPenLine } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses
	} from '../../internal/button-props.js';
	import type { ControlShape, Size, Variant } from '../../tokens.js';
	import { useCanvasContext } from './context.js';
	import type { CanvasTool } from './canvas-tokens.js';

	const TOOL_ICONS = {
		pen: luPenLine,
		eraser: luEraser
	} as const;

	export interface CanvasToolButtonProps {
		tool: CanvasTool;
		label?: string;
		variant?: Variant;
		size?: Size;
		shape?: ControlShape;
		ref?: HTMLButtonElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		tool,
		label,
		variant = 'outline',
		size = 'h-md',
		shape,
		ref = $bindable(null),
		children,
		class: className
	}: CanvasToolButtonProps = $props();

	const canvas = useCanvasContext();
	const active = $derived(canvas.tool() === tool);
	const classes = $derived([
		buildButtonClasses({ class: className }),
		active ? 'selected' : undefined
	]);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape }));

	function handleClick(): void {
		if (!canvas.disabled()) canvas.setTool(tool);
	}
</script>

<button
	bind:this={ref}
	type="button"
	aria-label={label ?? `Use the ${tool} tool`}
	aria-pressed={active}
	data-slot="canvas-tool-button"
	class={classes}
	onclick={handleClick}
	{...attrs}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={TOOL_ICONS[tool]} size={14} />
		<span>{tool}</span>
	{/if}
</button>
