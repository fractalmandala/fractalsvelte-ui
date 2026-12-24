<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import {
		luDownload,
		luRedo2,
		luTrash2,
		luUndo2
	} from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses
	} from '../../internal/button-props.js';
	import type { ControlShape, Size, Variant } from '../../tokens.js';
	import { useCanvasContext } from './context.js';
	import type { CanvasAction } from './canvas-tokens.js';

	const ACTION_ICONS = {
		undo: luUndo2,
		redo: luRedo2,
		clear: luTrash2,
		download: luDownload
	} as const;

	const ACTION_LABELS = {
		undo: 'Undo last stroke',
		redo: 'Redo last stroke',
		clear: 'Clear the drawing',
		download: 'Download the drawing'
	} as const;

	export interface CanvasActionButtonProps {
		action: CanvasAction;
		label?: string;
		fileName?: string;
		variant?: Variant;
		size?: Size;
		shape?: ControlShape;
		ref?: HTMLButtonElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		action,
		label,
		fileName = 'drawing.png',
		variant = 'outline',
		size = 'h-md',
		shape,
		ref = $bindable(null),
		children,
		class: className
	}: CanvasActionButtonProps = $props();

	const canvas = useCanvasContext();
	const blocked = $derived(
		action === 'undo'
			? !canvas.canUndo()
			: action === 'redo'
				? !canvas.canRedo()
				: canvas.strokeCount() === 0
	);
	const off = $derived(canvas.disabled() || blocked);
	const classes = $derived([
		buildButtonClasses({ iconOnly: !children, class: className }),
		off ? 'dim' : undefined
	]);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape }));

	function handleClick(): void {
		if (off) return;
		if (action === 'undo') canvas.undo();
		else if (action === 'redo') canvas.redo();
		else if (action === 'clear') canvas.clear();
		else canvas.download(fileName);
	}
</script>

<button
	bind:this={ref}
	type="button"
	aria-label={label ?? ACTION_LABELS[action]}
	data-slot="canvas-action-button"
	class={classes}
	disabled={off}
	onclick={handleClick}
	{...attrs}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={ACTION_ICONS[action]} size={14} />
	{/if}
</button>
