<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextSize } from '../../tokens.js';
	import { setSideNavContext, type SideNavEntry } from './context.js';

	export interface SideNavRootProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'onkeydown'> {
		label?: string;
		activeId?: string;
		onActiveChange?: (value: string) => void;
		collapsed?: boolean;
		roving?: boolean;
		disabled?: boolean;
		textSize?: TextSize;
		header?: Snippet;
		footer?: Snippet;
		onKeydown?: (event: KeyboardEvent) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label = 'Sidebar navigation',
		activeId = $bindable(''),
		onActiveChange,
		collapsed = $bindable(false),
		roving = true,
		disabled = false,
		textSize = 'text-md',
		header,
		footer,
		onKeydown,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: SideNavRootProps = $props();

	let entries = $state<SideNavEntry[]>([]);
	let focusedValue = $state('');

	const usable = $derived(entries.filter((entry) => !entry.disabled()));
	const tabStop = $derived(focusedValue || activeId || usable[0]?.value || '');

	function register(entry: SideNavEntry) {
		const at = entries.findIndex((candidate) => candidate.value === entry.value);
		if (at >= 0) entries.splice(at, 1, entry);
		else entries.push(entry);
		return () => {
			const index = entries.findIndex((candidate) => candidate.value === entry.value);
			if (index >= 0) entries.splice(index, 1);
			if (focusedValue === entry.value) focusedValue = '';
		};
	}

	function isCurrent(value: string, fallback: boolean) {
		return activeId ? value === activeId : fallback;
	}

	function tabIndexFor(value: string) {
		if (disabled) return -1;
		if (!roving) return 0;
		return value === tabStop ? 0 : -1;
	}

	function activate(value: string) {
		activeId = value;
		onActiveChange?.(value);
	}

	function focusEntry(entry: SideNavEntry | null) {
		if (!entry) return;
		focusedValue = entry.value;
		const node = entry.node();
		node?.focus();
		node?.scrollIntoView({ block: 'nearest' });
	}

	function step(delta: number) {
		const list = usable;
		if (!list.length) return;
		const at = list.findIndex((entry) => entry.value === (focusedValue || activeId));
		let next = at < 0 ? (delta > 0 ? 0 : list.length - 1) : at + delta;
		next = Math.min(list.length - 1, Math.max(0, next));
		focusEntry(list[next] ?? null);
	}

	function jump(edge: 'first' | 'last') {
		const list = usable;
		if (!list.length) return;
		focusEntry(edge === 'first' ? (list[0] ?? null) : (list[list.length - 1] ?? null));
	}

	function handleKeyDown(event: KeyboardEvent) {
		onKeydown?.(event);
		if (disabled || event.defaultPrevented) return;
		const key = event.key;
		if (key === 'Tab' || key === 'Escape') return;
		if (key === 'ArrowDown') {
			event.preventDefault();
			step(1);
			return;
		}
		if (key === 'ArrowUp') {
			event.preventDefault();
			step(-1);
			return;
		}
		if (key === 'Home') {
			event.preventDefault();
			jump('first');
			return;
		}
		if (key === 'End') {
			event.preventDefault();
			jump('last');
		}
	}

	function setFocused(value: string) {
		focusedValue = value;
	}

	setSideNavContext({
		rootDisabled: () => disabled,
		roving: () => roving,
		collapsed: () => collapsed,
		isCurrent,
		tabIndexFor,
		activate,
		setFocused,
		register
	});
</script>

<nav
	bind:this={ref}
	aria-label={label}
	data-slot="side-nav"
	data-collapsed={collapsed || undefined}
	data-disabled={disabled || undefined}
	class={[
		'box gap-md wfull min0 select-none',
		textSize,
		disabled ? 'dim pointer-none' : '',
		className
	]}
	onkeydown={handleKeyDown}
	{...restProps}
>
	{#if header}
		<div class="row ycenter gap-sm min0">{@render header()}</div>
	{/if}
	<div class="box gap-md grow min0 scroll-y scroll-thin">
		{@render children?.()}
	</div>
	{#if footer}
		<div class={['box gap-xs bt-sub', collapsed ? 'xcenter' : '']}>
			{@render footer()}
		</div>
	{/if}
</nav>
