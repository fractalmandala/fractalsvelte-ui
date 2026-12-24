<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ContainerShape, Orientation, Pad } from '../../tokens.js';
	import { LISTBOX_TYPEAHEAD_MS, listboxMaxHeightClass, type ListboxMaxHeight } from './listbox-tokens.js';
	import { setListboxContext, type ListboxItemEntry } from './context.js';

	export interface ListboxRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			| 'class'
			| 'children'
			| 'value'
			| 'type'
			| 'name'
			| 'required'
			| 'oninput'
			| 'onchange'
			| 'onblur'
		> {
		type?: 'single' | 'multiple';
		value?: string | string[];
		highlightedValue?: string;
		label?: string;
		labelledBy?: string;
		describedBy?: string;
		disabled?: boolean;
		required?: boolean;
		name?: string;
		loop?: boolean;
		allowDeselect?: boolean;
		selectOnFocus?: boolean;
		orientation?: Orientation;
		shape?: ContainerShape;
		pad?: Pad;
		maxHeight?: ListboxMaxHeight;
		onValueChange?: (value: string | string[]) => void;
		onHighlightedChange?: (value: string) => void;
		onBlur?: (event: FocusEvent & { currentTarget: HTMLDivElement }) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		type = 'single',
		value = $bindable(''),
		highlightedValue = $bindable(''),
		label,
		labelledBy,
		describedBy,
		disabled = false,
		required = false,
		name,
		loop = false,
		allowDeselect = false,
		selectOnFocus = true,
		orientation = 'vertical',
		shape = 'modern',
		pad = 'pad-xs',
		maxHeight = 'max-h-md',
		onValueChange,
		onHighlightedChange,
		onBlur,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ListboxRootProps = $props();

	const fallbackId = $props.id();

	let entries = $state<ListboxItemEntry[]>([]);
	let activeId = $state<string | null>(null);
	let anchorId = $state<string | null>(null);
	let buffer = $state('');
	let message = $state('');
	let bufferTimer: ReturnType<typeof setTimeout> | undefined;

	const multiple = $derived(type === 'multiple');
	const selection = $derived.by(() => {
		if (multiple) return Array.isArray(value) ? value : value ? [String(value)] : [];
		return typeof value === 'string' && value ? [value] : [];
	});
	const usable = $derived(entries.filter((entry) => !entry.disabled()));
	const activeEntry = $derived(entries.find((entry) => entry.id === activeId) ?? null);
	const frameClass = $derived(listboxMaxHeightClass(maxHeight));

	onDestroy(() => {
		if (bufferTimer !== undefined) clearTimeout(bufferTimer);
	});

	function uid(key: string) {
		return `${fallbackId}-option-${key.replace(/\s+/g, '-')}`;
	}

	function isSelected(key: string) {
		return key !== '' && selection.includes(key);
	}

	function register(entry: ListboxItemEntry) {
		const at = entries.findIndex((candidate) => candidate.id === entry.id);
		if (at >= 0) entries.splice(at, 1, entry);
		else entries.push(entry);
		return () => {
			const index = entries.findIndex((candidate) => candidate.id === entry.id);
			if (index >= 0) entries.splice(index, 1);
			if (activeId === entry.id) activeId = null;
		};
	}

	function announce(text: string) {
		message = text;
	}

	function write(next: string[]) {
		const resolved = multiple ? next : next[0] ?? '';
		value = resolved;
		onValueChange?.(resolved);
	}

	function paint(entry: ListboxItemEntry | null) {
		if (!entry) return;
		activeId = entry.id;
		highlightedValue = entry.value;
		onHighlightedChange?.(entry.value);
		entry.node()?.scrollIntoView({ block: 'nearest' });
	}

	function extendSelection(fromId: string, toId: string) {
		const list = usable;
		const a = list.findIndex((entry) => entry.id === fromId);
		const b = list.findIndex((entry) => entry.id === toId);
		if (a < 0 || b < 0) return;
		const range = list.slice(Math.min(a, b), Math.max(a, b) + 1).map((entry) => entry.value);
		anchorId = toId;
		write(multiple ? range : range.slice(-1));
		announce(`${range.length} ${range.length === 1 ? 'option' : 'options'} selected`);
	}

	function commit(entry: ListboxItemEntry, additive: boolean) {
		if (disabled || entry.disabled()) return;
		const key = entry.value;
		const picked = isSelected(key);
		anchorId = entry.id;
		if (multiple) {
			if (additive) {
				write(picked ? selection.filter((candidate) => candidate !== key) : [...selection, key]);
				announce(`${entry.label()}, ${picked ? 'deselected' : 'selected'}`);
				return;
			}
			write([key]);
			announce(`${entry.label()}, selected`);
			return;
		}
		if (allowDeselect && picked) {
			write([]);
			announce('Selection cleared');
			return;
		}
		write([key]);
		announce(`${entry.label()}, selected`);
	}

	function pageSize() {
		const row = usable[0]?.node()?.offsetHeight ?? 0;
		const box = ref?.clientHeight ?? 0;
		if (!row || !box) return 5;
		return Math.max(2, Math.floor(box / row) - 1);
	}

	function stepBy(delta: number, page = false) {
		const list = usable;
		if (!list.length) return null;
		const at = list.findIndex((entry) => entry.id === activeId);
		const stride = page ? pageSize() : 1;
		let next = at < 0 ? (delta > 0 ? 0 : list.length - 1) : at + delta * stride;
		if (next < 0) next = loop ? list.length - 1 : 0;
		if (next > list.length - 1) next = loop ? 0 : list.length - 1;
		return list[next] ?? null;
	}

	function move(delta: number, page: boolean, shift: boolean) {
		const target = stepBy(delta, page);
		if (!target) return;
		paint(target);
		if (shift && multiple) extendSelection(anchorId ?? target.id, target.id);
		else if (selectOnFocus) commit(target, false);
	}

	function jumpTo(edge: 'first' | 'last') {
		const list = usable;
		const target = edge === 'first' ? list[0] : list[list.length - 1];
		if (!target) return;
		paint(target);
		if (selectOnFocus) commit(target, false);
	}

	function searchBuffer(prefix: string) {
		const list = usable;
		if (!list.length) return;
		const at = list.findIndex((entry) => entry.id === activeId);
		const needle = prefix.trim().toLowerCase();
		if (!needle) return;
		for (let offset = 1; offset <= list.length; offset++) {
			const candidate = list[(((at + offset) % list.length) + list.length) % list.length];
			if (!candidate) continue;
			if (candidate.label().toLowerCase().startsWith(needle)) {
				paint(candidate);
				if (selectOnFocus) commit(candidate, false);
				return;
			}
		}
	}

	function typeInto(key: string) {
		if (bufferTimer !== undefined) clearTimeout(bufferTimer);
		buffer = `${buffer}${key}`;
		searchBuffer(buffer);
		bufferTimer = setTimeout(() => {
			buffer = '';
		}, LISTBOX_TYPEAHEAD_MS);
	}

	function onKeyDown(event: KeyboardEvent) {
		if (disabled) return;
		const key = event.key;
		if (key === 'Tab') return;
		if (key === 'ArrowDown' || key === 'ArrowUp') {
			event.preventDefault();
			move(key === 'ArrowDown' ? 1 : -1, false, event.shiftKey);
			return;
		}
		if (key === 'PageDown' || key === 'PageUp') {
			event.preventDefault();
			move(key === 'PageDown' ? 1 : -1, true, event.shiftKey);
			return;
		}
		if (key === 'Home' || key === 'End') {
			event.preventDefault();
			jumpTo(key === 'Home' ? 'first' : 'last');
			return;
		}
		if (key === 'Enter' || key === ' ' || key === 'Spacebar') {
			event.preventDefault();
			const target = activeEntry ?? usable[0] ?? null;
			if (!target) return;
			paint(target);
			commit(target, multiple || event.ctrlKey || event.metaKey);
			return;
		}
		if (key === 'Escape') {
			event.stopPropagation();
			buffer = '';
			activeId = null;
			announce('Highlight cleared');
			return;
		}
		if ((event.ctrlKey || event.metaKey) && key.toLowerCase() === 'a') {
			if (!multiple) return;
			event.preventDefault();
			write(usable.map((entry) => entry.value));
			announce(`All ${usable.length} options selected`);
			return;
		}
		if ((event.ctrlKey || event.metaKey) && key.toLowerCase() === 'e') {
			if (!multiple) return;
			event.preventDefault();
			write([]);
			announce('Selection cleared');
			return;
		}
		if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
			event.preventDefault();
			typeInto(key);
		}
	}

	function onFocus() {
		if (disabled || usable.length === 0) return;
		const chosen =
			entries.find((entry) => isSelected(entry.value) && !entry.disabled()) ??
			activeEntry ??
			usable[0] ??
			null;
		if (!chosen) return;
		activeId = chosen.id;
		highlightedValue = chosen.value;
		anchorId = chosen.id;
	}

	function handleBlur(event: FocusEvent & { currentTarget: HTMLDivElement }) {
		const next = event.relatedTarget as Node | null;
		if (!next || !event.currentTarget.contains(next)) {
			activeId = null;
			buffer = '';
		}
		onBlur?.(event);
	}

	function activate(id: string, additive: boolean) {
		const entry = entries.find((candidate) => candidate.id === id);
		if (!entry || entry.disabled()) return;
		ref?.focus({ preventScroll: true });
		paint(entry);
		commit(entry, multiple && additive);
	}

	function hover(id: string) {
		if (disabled) return;
		const entry = entries.find((candidate) => candidate.id === id);
		if (!entry || entry.disabled() || entry.id === activeId) return;
		activeId = entry.id;
		highlightedValue = entry.value;
		onHighlightedChange?.(entry.value);
	}

	setListboxContext({
		type: () => type,
		enabled: () => !disabled,
		uid,
		register,
		isSelected,
		isHighlighted: (id) => id === activeId,
		hover,
		activate,
		values: () => selection,
		selectedLabels: () =>
			selection.map((key) => entries.find((entry) => entry.value === key)?.label() ?? key)
	});
</script>

<div
	bind:this={ref}
	id={`${fallbackId}-listbox`}
	role="listbox"
	tabindex={disabled ? -1 : 0}
	aria-label={label}
	aria-labelledby={labelledBy}
	aria-describedby={describedBy}
	aria-multiselectable={multiple || undefined}
	aria-required={required || undefined}
	aria-disabled={disabled || undefined}
	aria-orientation={orientation === 'vertical' ? undefined : orientation}
	aria-activedescendant={activeId ?? undefined}
	data-slot="listbox"
	data-orientation={orientation}
	data-empty={entries.length === 0 || undefined}
	data-disabled={disabled || undefined}
	class={[
		'box wfull min0 select-none focus-ring',
		pad,
		shape,
		...frameClass,
		disabled ? 'dim pointer-none' : '',
		className
	]}
	onkeydown={onKeyDown}
	onfocus={onFocus}
	onblur={handleBlur}
	{...restProps}
>
	{@render children?.()}
</div>

{#if name}
	{#each selection as picked (picked)}
		<input type="hidden" {name} value={picked} />
	{/each}
{/if}

<span class="sr-only" role="status" aria-live="polite" aria-atomic="true">{message}</span>
