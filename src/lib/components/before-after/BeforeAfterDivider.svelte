<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import { useBeforeAfterContext } from './context.js';
	import { cssSplitFill } from './split-var.js';

	export interface BeforeAfterDividerProps {
		thickness?: number;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		thickness = 0.3,
		ref = $bindable(null),
		class: className
	}: BeforeAfterDividerProps = $props();

	const beforeAfter = useBeforeAfterContext();
	const width = $derived(Math.max(0.05, Math.min(4, thickness)) / 100);
</script>

<div
	bind:this={ref}
	aria-hidden="true"
	data-slot="before-after-divider"
	class={['fill', 'pointer-auto', 'cursor-ew-resize', className]}
	{@attach cssSplitFill(beforeAfter.fraction(), width)}
></div>
