<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';
	import { ALIGNS, type CanvasAlign } from './canvas-tokens.js';

	export interface CanvasToolbarProps {
		align?: CanvasAlign;
		gap?: Gap;
		ref?: HTMLDivElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		align = 'start',
		gap = 'gap-sm',
		ref = $bindable(null),
		children,
		class: className
	}: CanvasToolbarProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="canvas-toolbar"
	class={['row', 'wrap', ALIGNS[align], gap, className]}
>
	{@render children?.()}
</div>
