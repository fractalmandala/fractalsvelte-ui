<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Orientation } from '../../tokens.js';
	import { setResizableContext } from './context.js';
	import { ResizableController } from './resizable.svelte.js';

	export interface ResizableRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		orientation?: Orientation;
		sizes?: number[];
		onResize?: (sizes: number[]) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		orientation = 'horizontal',
		sizes = $bindable([]),
		onResize,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ResizableRootProps = $props();

	const state = new ResizableController({ orientation: () => orientation });
	setResizableContext(state);

	const same = (a: number[], b: number[]) =>
		a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 0.01);

	let echo: number[] | null = null;

	$effect(() => {
		const incoming = sizes;
		untrack(() => {
			if (echo && same(incoming, echo)) {
				echo = null;
				return;
			}
			if (
				incoming.length > 0 &&
				incoming.length === state.count() &&
				!same(incoming, state.sizes())
			)
				state.seed(incoming);
		});
	});

	$effect(() => {
		const next = state.sizes();
		untrack(() => {
			if (next.length === 0 || same(next, sizes)) return;
			echo = next.slice();
			sizes = next.slice();
			if (state.touched()) onResize?.(next.slice());
		});
	});

	function attachRoot(node: HTMLElement): () => void {
		state.setRoot(node);
		const observer = new ResizeObserver(() => state.measure());
		observer.observe(node);
		return () => {
			observer.disconnect();
			state.setRoot(undefined);
		};
	}
</script>

<div
	{...restProps}
	bind:this={ref}
	data-slot="resizable-root"
	data-orientation={orientation}
	class={[
		orientation === 'horizontal' ? 'row' : 'box',
		'wfull hfull min0 relative overflow-hidden',
		className
	]}
	{@attach attachRoot}
>
	{@render children?.()}
</div>
