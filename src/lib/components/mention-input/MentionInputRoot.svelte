<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import { setMentionInputContext, type MentionOptionEntry } from './context.js';
	import { caretBox, fallbackBox, type MentionCaretBox } from './mention-caret.js';
	import {
		DEFAULT_MENTION_SYMBOLS,
		defaultMentionPlacement,
		findMentionTrigger,
		MENTION_QUERY_LIMIT,
		mentionStatus,
		mentionToken,
		type MentionPlacement,
		type MentionSelection
	} from './mention-input-tokens.js';

	export interface MentionInputRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'value' | 'role' | 'disabled' | 'oninput' | 'onchange' | 'open'
		> {
		value?: string;
		query?: string;
		open?: boolean;
		label: string;
		symbols?: readonly string[];
		multiline?: boolean;
		placement?: MentionPlacement;
		offset?: number;
		maxQuery?: number;
		spaceAfter?: boolean;
		loop?: boolean;
		showWhenEmpty?: boolean;
		disabled?: boolean;
		describedBy?: string;
		onValueChange?: (next: string) => void;
		onQueryChange?: (query: string, symbol: string) => void;
		onOpenChange?: (open: boolean) => void;
		onSelect?: (selection: MentionSelection) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		value = $bindable(''),
		query = $bindable(''),
		open = $bindable(false),
		label,
		symbols = DEFAULT_MENTION_SYMBOLS,
		multiline = false,
		placement = defaultMentionPlacement,
		offset = 6,
		maxQuery = MENTION_QUERY_LIMIT,
		spaceAfter = true,
		loop = true,
		showWhenEmpty = false,
		disabled = false,
		describedBy,
		onValueChange,
		onQueryChange,
		onOpenChange,
		onSelect,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: MentionInputRootProps = $props();

	const fallbackId = $props.id();
	const anchorName = `--mention-${fallbackId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
	const fieldId = `${fallbackId}-field`;
	const listId = `${fallbackId}-list`;
	const statusId = `${fallbackId}-status`;

	let entries = $state<MentionOptionEntry[]>([]);
	let activeId = $state<string | null>(null);
	let caret = $state(0);
	let collapsed = $state(true);
	let focused = $state(false);
	let dismissedAt = $state<number | null>(null);
	let point = $state<MentionCaretBox | null>(null);
	let status = $state('');
	let seq = $state(0);
	let lastKey = '';

	let fieldNode: HTMLInputElement | HTMLTextAreaElement | null = null;
	let selEnd = $state(0);

	const trigger = $derived(
		focused && collapsed ? findMentionTrigger(value, caret, symbols, maxQuery) : null
	);
	const liveQuery = $derived(trigger?.query ?? '');
	const liveSymbol = $derived(trigger?.symbol ?? symbols[0] ?? DEFAULT_MENTION_SYMBOLS[0]);
	const usable = $derived(entries.filter((entry) => !entry.disabled()));
	const shouldOpen = $derived(
		!disabled &&
			trigger !== null &&
			trigger.start !== dismissedAt &&
			(usable.length > 0 || showWhenEmpty)
	);
	const describedKeyId = $derived(describedBy);

	const anchorVars = cssVars(() => ({
		'--anchor': anchorName,
		'--offset': `${offset}px`,
		'--px': point?.x ?? null,
		'--py': point?.y ?? null
	}));

	function uid(key: string) {
		return `${fallbackId}-option-${key.replace(/\s+/g, '-')}`;
	}

	function register(entry: MentionOptionEntry) {
		const at = entries.findIndex((candidate) => candidate.id === entry.id);
		if (at >= 0) entries.splice(at, 1, entry);
		else entries.push(entry);
		return () => {
			const index = entries.findIndex((candidate) => candidate.id === entry.id);
			if (index >= 0) entries.splice(index, 1);
			if (activeId === entry.id) activeId = null;
		};
	}

	function paint(entry: MentionOptionEntry | null) {
		activeId = entry?.id ?? null;
		entry?.node()?.scrollIntoView({ block: 'nearest' });
	}

	function step(delta: number) {
		const list = usable;
		if (list.length === 0) return;
		const at = list.findIndex((entry) => entry.id === activeId);
		let next = at < 0 ? (delta > 0 ? 0 : list.length - 1) : at + delta;
		if (next < 0) next = loop ? list.length - 1 : 0;
		if (next > list.length - 1) next = loop ? 0 : list.length - 1;
		paint(list[next] ?? null);
	}

	function dismiss() {
		dismissedAt = trigger?.start ?? null;
		activeId = null;
	}

	function sync(node: HTMLInputElement | HTMLTextAreaElement) {
		caret = node.selectionStart ?? 0;
		selEnd = node.selectionEnd ?? caret;
		collapsed = caret === selEnd;
		seq += 1;
	}

	function accept(id: string) {
		const entry = entries.find((candidate) => candidate.id === id);
		if (!entry || entry.disabled() || trigger === null) return;
		const name = entry.label();
		const token = mentionToken(liveSymbol, name) + (spaceAfter ? ' ' : '');
		const from = trigger.start;
		const next = value.slice(0, from) + token + value.slice(caret);
		const at = from + token.length;
		value = next;
		onValueChange?.(next);
		caret = at;
		selEnd = at;
		collapsed = true;
		dismissedAt = from;
		activeId = null;
		status = `${name} added`;
		seq += 1;
		const node = fieldNode;
		if (node) {
			node.focus({ preventScroll: true });
			node.value = next;
			node.setSelectionRange(at, at);
		}
		onSelect?.({ value: entry.value, label: name, symbol: liveSymbol, start: from });
	}

	function keydown(event: KeyboardEvent) {
		const key = event.key;
		if (key === 'ArrowDown' || key === 'ArrowUp') {
			if (trigger === null) return;
			event.preventDefault();
			if (dismissedAt !== null) dismissedAt = null;
			step(key === 'ArrowDown' ? 1 : -1);
			return;
		}
		if (key === 'Enter') {
			if (!open || activeId === null || event.isComposing) return;
			if (multiline && event.shiftKey) return;
			event.preventDefault();
			accept(activeId);
			return;
		}
		if (key === 'Escape') {
			if (!open) return;
			event.preventDefault();
			event.stopPropagation();
			dismiss();
			return;
		}
		if (key === 'Tab' && open) dismiss();
	}

	$effect(() => {
		if (query === liveQuery) return;
		query = liveQuery;
		onQueryChange?.(liveQuery, liveSymbol);
	});

	$effect(() => {
		if (open === shouldOpen) return;
		open = shouldOpen;
		onOpenChange?.(shouldOpen);
	});

	$effect(() => {
		if (dismissedAt === null || trigger?.start === dismissedAt) return;
		dismissedAt = null;
	});

	$effect(() => {
		const key = `${liveSymbol}:${liveQuery}|${usable.map((entry) => entry.id).join(',')}`;
		if (key === lastKey) return;
		lastKey = key;
		paint(usable[0] ?? null);
	});

	$effect(() => {
		if (!shouldOpen) {
			if (point !== null) point = null;
			return;
		}
		const node = fieldNode;
		if (!node) return;
		void seq;
		status = mentionStatus(usable.length, liveQuery);
		const next = caretBox(node, trigger?.start ?? caret, multiline) ?? fallbackBox(node);
		if (next.x !== point?.x || next.y !== point?.y || next.line !== point?.line) point = next;
	});

	setMentionInputContext({
		text: () => value,
		query: () => liveQuery,
		symbol: () => liveSymbol,
		symbols: () => symbols,
		open: () => open,
		multiline: () => multiline,
		disabled: () => disabled,
		label: () => label,
		status: () => status,
		anchored: () => point !== null,
		placement: () => placement,
		selection: () => ({ start: caret, end: selEnd }),
		activeId: () => activeId,
		optionCount: () => usable.length,
		fieldId: () => fieldId,
		listId: () => listId,
		statusId: () => statusId,
		describedBy: () => describedKeyId,
		uid,
		register,
		isHighlighted: (id) => id === activeId,
		hover: (id) => {
			if (activeId !== id) activeId = id;
		},
		accept,
		setText: (next, start, end) => {
			value = next;
			onValueChange?.(next);
			caret = start;
			selEnd = end;
			collapsed = start === end;
			seq += 1;
		},
		refresh: (start, end) => {
			caret = start;
			selEnd = end;
			collapsed = start === end;
			seq += 1;
		},
		setFieldNode: (node) => {
			fieldNode = node;
			if (node) sync(node);
			else seq += 1;
			if (!node) focused = false;
		},
		focusIn: () => {
			focused = true;
			if (fieldNode) sync(fieldNode);
		},
		focusOut: () => {
			focused = false;
		},
		keydown,
		dismiss
	});
</script>

<div
	bind:this={ref}
	data-slot="mention-input-root"
	data-open={open ? '' : undefined}
	class={['box', 'gap-xs', 'wfull', 'min0', className]}
	{@attach anchorVars}
	{...restProps}
>
	{@render children?.()}
	{#if open && point}
		<span class="at-pointer" data-slot="mention-input-anchor" aria-hidden="true"></span>
	{/if}
</div>

<span id={statusId} class="sr-only" role="status" aria-live="polite" aria-atomic="true">
	{status}
</span>
