<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssSize } from '../../internal/size-var.svelte.js';
	import { useResizableContext } from './context.js';
	import { cssBoxVars } from './resizable.svelte.js';
	import type { WminClass } from './resizable-tokens.js';

	export interface ResizablePanelProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		defaultSize?: number;
		minSize?: number;
		maxSize?: number;
		minWidth?: WminClass;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		defaultSize,
		minSize = 10,
		maxSize = 90,
		minWidth,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ResizablePanelProps = $props();

	const group = useResizableContext();
	const id = $props.id();

	const record = {
		id,
		get defaultSize() {
			return defaultSize;
		},
		get minSize() {
			return minSize;
		},
		get maxSize() {
			return maxSize;
		},
		el: undefined as HTMLElement | undefined
	};

	const unregister = group.register(record);
	$effect(() => unregister);

	const horizontal = $derived(group.orientation() === 'horizontal');
	const index = $derived(group.indexOf(id));
	const pct = $derived(group.sizeOf(id));
	const box = $derived(horizontal ? undefined : group.paneBox(index));
	const size = $derived(pct === undefined ? 'auto' : `${Math.round(pct * 10) / 10}%`);

	const keep = (): void => undefined;

	function mount(node: HTMLElement): () => void {
		record.el = node;
		ref = node;
		group.sort();
		return () => {
			record.el = undefined;
			ref = null;
		};
	}
</script>

<div
	{...restProps}
	{id}
	data-slot="resizable-pane"
	data-orientation={horizontal ? 'horizontal' : 'vertical'}
	class={[
		horizontal ? 'sized hfull min0 overflow-hidden' : 'indicator pointer-auto min0 overflow-hidden',
		horizontal && minWidth,
		className
	]}
	{@attach mount}
	{@attach cssBoxVars(box)}
	{@attach horizontal ? cssSize(size) : keep}
>
	{@render children?.()}
</div>
