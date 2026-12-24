<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ContainerShape } from '../../tokens.js';
	import { setBeforeAfterContext } from './context.js';
	import { FRAMES, type BeforeAfterFrame } from './before-after-tokens.js';

	export interface BeforeAfterRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'value'> {
		value?: number;
		label?: string;
		frame?: BeforeAfterFrame;
		shape?: ContainerShape;
		step?: number;
		disabled?: boolean;
		ref?: HTMLDivElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		value = $bindable(50),
		label = 'Before and after comparison',
		frame = '16-9',
		shape = 'modern',
		step = 2,
		disabled = false,
		ref = $bindable(null),
		children,
		class: className,
		...restProps
	}: BeforeAfterRootProps = $props();

	let dragging = $state(false);

	const percent = $derived(Math.max(0, Math.min(100, value)));
	const fraction = $derived(percent / 100);

	function commit(next: number): void {
		if (disabled) return;
		value = Math.max(0, Math.min(100, next));
	}

	setBeforeAfterContext({
		fraction: () => fraction,
		step: () => step,
		disabled: () => disabled,
		setFraction: commit
	});

	function applyPointer(event: PointerEvent): void {
		const box = ref?.getBoundingClientRect();
		if (!box || box.width <= 0) return;
		commit(((event.clientX - box.left) / box.width) * 100);
	}
</script>

<div
	bind:this={ref}
	role="group"
	aria-label={label}
	data-slot="before-after"
	data-shape={shape}
	data-state={dragging ? 'dragging' : undefined}
	class={[
		'wfull',
		FRAMES[frame],
		'bg-panel border-subtle select-none touch-none',
		disabled ? 'dim pointer-none' : 'pointer',
		className
	]}
	onpointerdown={(event) => {
		if (disabled) return;
		dragging = true;
		ref?.setPointerCapture(event.pointerId);
		applyPointer(event);
	}}
	onpointermove={(event) => {
		if (dragging) applyPointer(event);
	}}
	onpointerup={() => (dragging = false)}
	onpointercancel={() => (dragging = false)}
	{...restProps}
>
	{@render children?.()}
</div>
