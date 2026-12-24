<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { Popover } from '../popover/index.js';
	import { setNotificationCenterContext } from './context.js';
	import {
		defaultNotificationCenterFilter,
		type NotificationCenterEntry,
		type NotificationCenterFilter
	} from './notification-center-tokens.js';

	export interface NotificationCenterRootProps
		extends Omit<
			HTMLAttributes<HTMLSpanElement>,
			| 'class'
			| 'children'
			| 'style'
			| 'value'
			| 'label'
			| 'icon'
			| 'open'
			| 'prefix'
			| 'onkeydown'
			| 'filter'
			| 'group'
			| 'shape'
			| 'content'
			| 'src'
			| 'alt'
			| 'datetime'
			| 'type'
			| 'href'
		> {
		notifications?: NotificationCenterEntry[];
		open?: boolean;
		filter?: NotificationCenterFilter;
		label?: string;
		onOpenChange?: (open: boolean) => void;
		onFilterChange?: (filter: NotificationCenterFilter) => void;
		onReadChange?: (entry: NotificationCenterEntry, read: boolean) => void;
		onDismiss?: (entry: NotificationCenterEntry) => void;
		onSelect?: (entry: NotificationCenterEntry) => void;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		notifications = [],
		open = $bindable(false),
		filter = $bindable(defaultNotificationCenterFilter),
		label = 'Notifications',
		onOpenChange,
		onFilterChange,
		onReadChange,
		onDismiss,
		onSelect,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: NotificationCenterRootProps = $props();

	const uid = $props.id();

	let readOverrides = $state<Record<string, boolean>>({});
	let dismissed = $state<string[]>([]);
	let activeId = $state<string | null>(null);
	let expandedId = $state<string | null>(null);
	const nodes = new Map<string, HTMLButtonElement>();

	const entries = $derived.by(() =>
		notifications
			.filter((entry) => !dismissed.includes(entry.id))
			.map((entry) => ({
				...entry,
				read: entry.id in readOverrides ? Boolean(readOverrides[entry.id]) : entry.read === true
			}))
	);
	const unreadCount = $derived(entries.filter((entry) => !entry.read).length);
	const readCount = $derived(entries.length - unreadCount);
	const visible = $derived(
		filter === 'unread' ? entries.filter((entry) => !entry.read) : entries
	);
	const summary = $derived(
		unreadCount > 0
			? `${unreadCount} update${unreadCount === 1 ? '' : 's'} waiting for you`
			: 'You are all caught up'
	);

	function isRead(entry: NotificationCenterEntry) {
		return entry.read === true;
	}

	function applyFilter(next: NotificationCenterFilter) {
		filter = next;
		expandedId = null;
		onFilterChange?.(next);
	}

	function setRead(id: string, read: boolean) {
		const entry = entries.find((candidate) => candidate.id === id);
		if (!entry) return;
		const order = visible.map((candidate) => candidate.id);
		const at = order.indexOf(id);
		readOverrides = { ...readOverrides, [id]: read };
		if (read && filter === 'unread') {
			expandedId = null;
			const nextId = order[at + 1] ?? order[at - 1] ?? null;
			activeId = nextId;
			if (nextId) {
				requestAnimationFrame(() => focusItem(nextId));
			}
		}
		onReadChange?.({ ...entry, read }, read);
	}

	function markAllRead() {
		const unread = entries.filter((entry) => !entry.read);
		if (unread.length === 0) return;
		const next = { ...readOverrides };
		for (const entry of unread) next[entry.id] = true;
		readOverrides = next;
		expandedId = null;
		for (const entry of unread) onReadChange?.({ ...entry, read: true }, true);
	}

	function dismiss(id: string) {
		const entry = notifications.find((candidate) => candidate.id === id);
		const order = visible.map((candidate) => candidate.id);
		const at = order.indexOf(id);
		dismissed = [...dismissed, id];
		if (expandedId === id) expandedId = null;
		const nextId = order[at + 1] ?? order[at - 1] ?? null;
		activeId = nextId;
		if (nextId) {
			requestAnimationFrame(() => focusItem(nextId));
		}
		if (entry) onDismiss?.(entry);
	}

	function clearRead() {
		const read = entries.filter((entry) => entry.read);
		if (read.length === 0) return;
		dismissed = [...dismissed, ...read.map((entry) => entry.id)];
		expandedId = null;
		activeId = null;
		for (const entry of read) onDismiss?.(entry);
	}

	function toggleExpanded(id: string) {
		expandedId = expandedId === id ? null : id;
		activeId = id;
		const entry = entries.find((candidate) => candidate.id === id);
		if (expandedId === id && entry) onSelect?.(entry);
	}

	function focusItem(id: string) {
		const node = nodes.get(id);
		if (!node) return;
		node.focus({ preventScroll: true });
		node.scrollIntoView({ block: 'nearest' });
	}

	function registerNode(id: string, node: HTMLButtonElement | null) {
		if (node) nodes.set(id, node);
		else nodes.delete(id);
	}

	function close() {
		open = false;
		onOpenChange?.(false);
	}

	setNotificationCenterContext({
		entries: () => entries,
		visible: () => visible,
		filter: () => filter,
		totalCount: () => entries.length,
		unreadCount: () => unreadCount,
		readCount: () => readCount,
		activeId: () => activeId,
		expandedId: () => expandedId,
		summary: () => summary,
		label: () => label,
		isRead,
		setFilter: applyFilter,
		setActive: (id) => (activeId = id),
		toggleExpanded,
		setRead,
		markAllRead,
		dismiss,
		clearRead,
		close,
		registerNode,
		focusItem,
		uid: (part) => `${uid}-${part}`
	});
</script>

<Popover.Root bind:open {onOpenChange}>
	<span
		bind:this={ref}
		data-slot="notification-center"
		data-unread={unreadCount}
		class={['row min0', className]}
		{...restProps}
	>
		{@render children?.()}
	</span>
</Popover.Root>
