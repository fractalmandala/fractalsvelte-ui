<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, Orientation, Size, TextSize } from '../../tokens.js';
	import { setStepperContext, type StepperEntry } from './context.js';

	export interface StepperRootProps
		extends Omit<
			HTMLAttributes<HTMLOListElement>,
			| 'class'
			| 'children'
			| 'value'
			| 'role'
			| 'aria-disabled'
			| 'oninput'
			| 'onchange'
			| 'onkeydown'
			| 'reversed'
			| 'start'
		> {
		value?: number;
		orientation?: Orientation;
		linear?: boolean;
		dense?: boolean;
		connectors?: boolean;
		disabled?: boolean;
		loop?: boolean;
		label?: string;
		labelledBy?: string;
		describedBy?: string;
		indicatorSize?: Size;
		indicatorShape?: ControlShape;
		textSize?: TextSize;
		onValueChange?: (value: number) => void;
		onkeydown?: HTMLAttributes<HTMLOListElement>['onkeydown'];
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		value = $bindable(0),
		orientation = 'horizontal',
		linear = false,
		dense = false,
		connectors = true,
		disabled = false,
		loop = false,
		label,
		labelledBy,
		describedBy,
		indicatorSize,
		indicatorShape = 'round',
		textSize = 'text-sm',
		onValueChange,
		onkeydown,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: StepperRootProps = $props();

	let entries = $state<StepperEntry[]>([]);
	let message = $state('');

	const usable = $derived(entries.filter((entry) => !entry.disabled()));
	const count = $derived(entries.length);
	const activeEntry = $derived(entries.at(Math.min(Math.max(value, 0), Math.max(count - 1, 0))));
	const tabStop = $derived.by(() => {
		const list = usable;
		if (list.length === 0) return -1;
		const active = activeEntry;
		if (active && list.includes(active)) return entries.indexOf(active);
		return list[0] ? entries.indexOf(list[0]) : -1;
	});

	function register(entry: StepperEntry) {
		const at = entries.findIndex((candidate) => candidate.id === entry.id);
		if (at >= 0) entries.splice(at, 1, entry);
		else entries.push(entry);
		return () => {
			const index = entries.findIndex((candidate) => candidate.id === entry.id);
			if (index >= 0) entries.splice(index, 1);
		};
	}

	function go(position: number, moveFocus = false) {
		if (disabled) return;
		if (position < 0 || position >= entries.length) return;
		if (linear && position > value + 1) return;
		const entry = entries[position];
		if (!entry || entry.disabled()) return;
		value = position;
		onValueChange?.(position);
		message = `Step ${position + 1} of ${entries.length}: ${entry.label()}`;
		if (moveFocus) {
			entry.node()?.focus();
			entry.node()?.scrollIntoView({ block: 'nearest' });
		}
	}

	function stepBy(delta: number) {
		const list = usable;
		if (list.length === 0) return;
		const at = activeEntry ? list.indexOf(activeEntry) : -1;
		let next = at < 0 ? (delta > 0 ? 0 : list.length - 1) : at + delta;
		if (next < 0) next = loop ? list.length - 1 : 0;
		if (next >= list.length) next = loop ? 0 : list.length - 1;
		const target = list[next];
		if (!target) return;
		go(entries.indexOf(target), true);
	}

	function jump(edge: 'first' | 'last') {
		const list = usable;
		const target = edge === 'first' ? list[0] : list.at(-1);
		if (!target) return;
		go(entries.indexOf(target), true);
	}

	function handleKeyDown(
		event: KeyboardEvent & { currentTarget: EventTarget & HTMLOListElement }
	) {
		onkeydown?.(event);
		if (disabled || event.defaultPrevented) return;
		const along = orientation === 'horizontal';
		const forward = along ? event.key === 'ArrowRight' : event.key === 'ArrowDown';
		const back = along ? event.key === 'ArrowLeft' : event.key === 'ArrowUp';
		if (event.key === 'Home' || event.key === 'End') {
			event.preventDefault();
			jump(event.key === 'Home' ? 'first' : 'last');
			return;
		}
		if (!forward && !back) return;
		event.preventDefault();
		stepBy(forward ? 1 : -1);
	}

	setStepperContext({
		orientation: () => orientation,
		dense: () => dense,
		linear: () => linear,
		disabled: () => disabled,
		connectors: () => connectors,
		indicatorSize: () => indicatorSize ?? (dense ? 'h-sm' : 'h-bs'),
		indicatorShape: () => indicatorShape,
		textSize: () => textSize,
		contentGap: () => (dense ? 'gap-xs' : 'gap-sm'),
		value: () => value,
		register,
		indexOf: (id) =>
			entries.findIndex((entry) => entry.id === id),
		count: () => count,
		tabStop: () => tabStop,
		go,
		stepBy,
		jump
	});
</script>

<ol
	bind:this={ref}
	role="list"
	aria-label={label}
	aria-labelledby={labelledBy}
	aria-describedby={describedBy}
	data-slot="stepper"
	data-orientation={orientation}
	data-disabled={disabled ? 'true' : undefined}
	data-linear={linear || undefined}
	class={[
		orientation === 'horizontal' ? 'row wrap ytop' : 'box',
		'wfull min0 ta-l',
		orientation === 'vertical' ? (dense ? 'gap-sm' : 'gap-md') : '',
		className
	]}
	onkeydown={handleKeyDown}
	{...restProps}
>
	{@render children?.()}
</ol>

<span class="sr-only" role="status" aria-live="polite" aria-atomic="true">{message}</span>
