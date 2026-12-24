<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ContainerShape, Pad, TextSize } from '../../tokens.js';
	import { TREE_INDENTS, TREE_TYPEAHEAD_MS, type TreeIndent } from './tree-tokens.js';
	import { setTreeContext, type TreeItemEntry } from './context.js';

	export interface TreeRootProps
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
		expanded?: string[];
		focusedValue?: string;
		label?: string;
		labelledBy?: string;
		describedBy?: string;
		disabled?: boolean;
		required?: boolean;
		name?: string;
		selectOnFocus?: boolean;
		indent?: TreeIndent;
		textSize?: TextSize;
		shape?: ContainerShape;
		pad?: Pad;
		onValueChange?: (value: string | string[]) => void;
		onExpandedChange?: (expanded: string[]) => void;
		onFocusedChange?: (value: string) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		type = 'single',
		value = $bindable(''),
		expanded = $bindable([]),
		focusedValue = $bindable(''),
		label,
		labelledBy,
		describedBy,
		disabled = false,
		required = false,
		name,
		selectOnFocus = false,
		indent = 'pl-sm',
		textSize = 'text-sm',
		shape = 'modern',
		pad = 'pad-xs',
		onValueChange,
		onExpandedChange,
		onFocusedChange,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TreeRootProps = $props();

	const fallbackId = $props.id();

	let entries = $state<TreeItemEntry[]>([]);
	let buffer = $state('');
	let message = $state('');
	let anchorValue = $state<string | null>(null);
	let bufferTimer: ReturnType<typeof setTimeout> | undefined;

	const multiple = $derived(type === 'multiple');
	const selection = $derived.by(() => {
		if (multiple) return Array.isArray(value) ? value : value ? [String(value)] : [];
		return typeof value === 'string' && value ? [value] : [];
	});
	const openSet = $derived(new Set(expanded));

	onDestroy(() => {
		if (bufferTimer !== undefined) clearTimeout(bufferTimer);
	});

	function uid(key: string) {
		return `${fallbackId}-node-${key.replace(/\s+/g, '-')}`;
	}

	function isSelected(key: string) {
		return key !== '' && selection.includes(key);
	}

	function precedes(a: TreeItemEntry, node: HTMLElement) {
		const other = a.node();
		if (!other || other === node) return false;
		if (typeof Node === 'undefined') return false;
		return (node.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_PRECEDING) > 0;
	}

	function register(entry: TreeItemEntry) {
		const existing = entries.findIndex((candidate) => candidate.id === entry.id);
		if (existing >= 0) entries.splice(existing, 1);
		const node = entry.node();
		let at = entries.length;
		if (node) {
			const before = entries.filter((candidate) => precedes(candidate, node)).length;
			at = before;
		}
		entries.splice(at, 0, entry);
		return () => {
			const index = entries.findIndex((candidate) => candidate.id === entry.id);
			if (index >= 0) entries.splice(index, 1);
			if (anchorValue === entry.value) anchorValue = null;
		};
	}

	function entryOf(key: string) {
		return entries.find((candidate) => candidate.value === key) ?? null;
	}

	function usable() {
		return entries.filter((entry) => !entry.disabled());
	}

	function announce(text: string) {
		message = text;
	}

	function write(next: string[]) {
		const resolved = multiple ? next : next[0] ?? '';
		value = resolved;
		onValueChange?.(resolved);
	}

	function commit(key: string, additive: boolean, extend = false) {
		if (disabled) return;
		const entry = entryOf(key);
		if (!entry || entry.disabled()) return;
		if (extend && multiple) {
			extendSelection(anchorValue ?? key, key);
			return;
		}
		const picked = isSelected(key);
		anchorValue = key;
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
		write([key]);
		announce(`${entry.label()}, selected at level ${entry.level()}`);
	}

	function extendSelection(fromValue: string, toValue: string) {
		const list = usable();
		const a = list.findIndex((entry) => entry.value === fromValue);
		const b = list.findIndex((entry) => entry.value === toValue);
		if (a < 0 || b < 0) return;
		const range = list.slice(Math.min(a, b), Math.max(a, b) + 1).map((entry) => entry.value);
		anchorValue = toValue;
		write(multiple ? range : range.slice(-1));
		announce(`${range.length} nodes selected`);
	}

	function writeExpanded(next: string[]) {
		expanded = next;
		onExpandedChange?.(next);
	}

	function setExpansion(key: string, next: boolean) {
		const entry = entryOf(key);
		if (!entry || !entry.branch()) return;
		const isOpen = openSet.has(key);
		if (isOpen === next) return;
		writeExpanded(isOpen ? expanded.filter((candidate) => candidate !== key) : [...expanded, key]);
		const label = entry.label();
		announce(`${label}, ${next ? 'expanded' : 'collapsed'}`);
		if (!next && focusedValue && !entryOf(focusedValue)) {
			focusValue(key);
		}
	}

	function toggleExpansion(key: string) {
		setExpansion(key, !openSet.has(key));
	}

	function seedExpansion(key: string, next: boolean) {
		if (!next || openSet.has(key)) return;
		writeExpanded([...expanded, key]);
	}

	function collapseSiblings(key: string) {
		const entry = entryOf(key);
		if (!entry) return;
		const parent = entry.parent();
		const closed = entries
			.filter((candidate) => candidate.parent() === parent && candidate.value !== key)
			.filter((candidate) => candidate.branch() && openSet.has(candidate.value))
			.map((candidate) => candidate.value);
		if (closed.length === 0) return;
		writeExpanded(expanded.filter((candidate) => !closed.includes(candidate)));
		announce(`${closed.length} ${closed.length === 1 ? 'sibling' : 'siblings'} collapsed`);
	}

	function childrenOf(key: string) {
		return usable().filter((entry) => entry.parent() === key);
	}

	function parentOf(entry: TreeItemEntry) {
		const key = entry.parent();
		return key ? entryOf(key) : null;
	}

	function stepFrom(key: string | null, delta: number) {
		const list = usable();
		if (!list.length) return null;
		const at = key === null ? -1 : list.findIndex((entry) => entry.value === key);
		if (at < 0) return delta > 0 ? (list[0] ?? null) : (list[list.length - 1] ?? null);
		const next = Math.min(list.length - 1, Math.max(0, at + delta));
		return list[next] ?? null;
	}

	function reveal(node: HTMLElement | null) {
		node?.focus();
		node?.scrollIntoView({ block: 'nearest' });
	}

	function focusEntry(entry: TreeItemEntry | null, extend: boolean) {
		if (!entry) return;
		focusedValue = entry.value;
		onFocusedChange?.(entry.value);
		reveal(entry.node());
		if (extend && multiple) extendSelection(anchorValue ?? entry.value, entry.value);
		else if (selectOnFocus) commit(entry.value, false);
	}

	function searchBuffer(prefix: string, from: string | null) {
		const list = usable();
		if (!list.length) return;
		const at = list.findIndex((entry) => entry.value === from);
		const needle = prefix.trim().toLowerCase();
		if (!needle) return;
		for (let offset = 1; offset <= list.length; offset++) {
			const candidate = list[(((at + offset) % list.length) + list.length) % list.length];
			if (!candidate) continue;
			if (candidate.label().toLowerCase().startsWith(needle)) {
				focusEntry(candidate, false);
				return;
			}
		}
	}

	function typeInto(key: string, from: string | null) {
		if (bufferTimer !== undefined) clearTimeout(bufferTimer);
		buffer = `${buffer}${key}`;
		searchBuffer(buffer, from);
		bufferTimer = setTimeout(() => {
			buffer = '';
		}, TREE_TYPEAHEAD_MS);
	}

	function onKeyDown(event: KeyboardEvent) {
		if (disabled) return;
		const current = entryOf(focusedValue) ?? usable()[0] ?? null;
		const key = event.key;
		if (key === 'Tab') return;

		if (key === 'ArrowDown' || key === 'ArrowUp') {
			event.preventDefault();
			focusEntry(stepFrom(current?.value ?? null, key === 'ArrowDown' ? 1 : -1), event.shiftKey);
			return;
		}

		if (key === 'ArrowRight') {
			event.preventDefault();
			if (!current) return;
			if (current.branch() && !openSet.has(current.value)) {
				setExpansion(current.value, true);
				return;
			}
			const first = childrenOf(current.value)[0] ?? null;
			if (first) focusEntry(first, false);
			return;
		}

		if (key === 'ArrowLeft') {
			event.preventDefault();
			if (!current) return;
			if (current.branch() && openSet.has(current.value)) {
				setExpansion(current.value, false);
				return;
			}
			focusEntry(parentOf(current), false);
			return;
		}

		if (key === 'Home' || key === 'End') {
			event.preventDefault();
			const list = usable();
			focusEntry(key === 'Home' ? (list[0] ?? null) : (list[list.length - 1] ?? null), event.shiftKey);
			return;
		}

		if (key === 'Enter') {
			event.preventDefault();
			if (current) commit(current.value, multiple);
			return;
		}

		if (key === ' ' || key === 'Spacebar') {
			event.preventDefault();
			if (!current) return;
			if (current.branch()) toggleExpansion(current.value);
			else commit(current.value, multiple);
			return;
		}

		if (key === '*' && current) {
			event.preventDefault();
			collapseSiblings(current.value);
			return;
		}

		if ((event.ctrlKey || event.metaKey) && key.toLowerCase() === 'a') {
			if (!multiple) return;
			event.preventDefault();
			write(usable().map((entry) => entry.value));
			announce(`All ${usable().length} visible nodes selected`);
			return;
		}

		if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
			event.preventDefault();
			typeInto(key, current?.value ?? null);
		}
	}

	function focusValue(key: string) {
		const entry = entryOf(key);
		if (!entry) return;
		focusedValue = key;
		onFocusedChange?.(key);
		reveal(entry.node());
	}

	function setFocused(key: string) {
		focusedValue = key;
		onFocusedChange?.(key);
		anchorValue = anchorValue ?? key;
	}

	function rovingValue() {
		return focusedValue || selection[0] || entries[0]?.value || '';
	}

	setTreeContext({
		type: () => type,
		enabled: () => !disabled,
		uid,
		indentClass: () => indent,
		register,
		isSelected,
		isExpanded: (key) => openSet.has(key),
		isFocused: (key) => key === rovingValue(),
		setFocused,
		focusValue,
		toggleExpansion,
		seedExpansion,
		commit
	});
</script>

<div
	bind:this={ref}
	id={`${fallbackId}-tree`}
	role="tree"
	aria-label={label}
	aria-labelledby={labelledBy}
	aria-describedby={describedBy}
	aria-multiselectable={multiple || undefined}
	aria-required={required || undefined}
	aria-disabled={disabled || undefined}
	data-slot="tree"
	data-empty={entries.length === 0 || undefined}
	data-disabled={disabled || undefined}
	class={[
		'box wfull min0 select-none border',
		pad,
		shape,
		textSize,
		disabled ? 'dim pointer-none' : '',
		className
	]}
	onkeydown={onKeyDown}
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
