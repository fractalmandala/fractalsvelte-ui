<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';
	import {
		BOTTOM_NAV_DISTRIBUTION_CLASS,
		defaultBottomNavDistribution,
		defaultBottomNavBadgeTone,
		type BottomNavBadgeTone,
		type BottomNavDistribution
	} from './bottom-nav-tokens.js';
	import { setBottomNavContext, type BottomNavEntry } from './context.js';

	export interface BottomNavRootProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'onkeydown'> {
		label?: string;
		activeId?: string;
		onActiveChange?: (value: string) => void;
		distribution?: BottomNavDistribution;
		badgeTone?: BottomNavBadgeTone;
		gap?: Gap;
		roving?: boolean;
		disabled?: boolean;
		onKeydown?: (event: KeyboardEvent) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label = 'Bottom navigation',
		activeId = $bindable(''),
		onActiveChange,
		distribution = defaultBottomNavDistribution,
		badgeTone = defaultBottomNavBadgeTone,
		gap = 'gap-xs',
		roving = true,
		disabled = false,
		onKeydown,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: BottomNavRootProps = $props();

	let entries = $state<BottomNavEntry[]>([]);
	let focusedValue = $state('');

	const usable = $derived(entries.filter((entry) => !entry.disabled()));
	const tabStop = $derived(focusedValue || activeId || usable[0]?.value || '');

	function register(entry: BottomNavEntry) {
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

	function focusEntry(entry: BottomNavEntry | null) {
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
		if (key === 'ArrowRight' || key === 'ArrowDown') {
			event.preventDefault();
			step(1);
			return;
		}
		if (key === 'ArrowLeft' || key === 'ArrowUp') {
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

	setBottomNavContext({
		rootDisabled: () => disabled,
		roving: () => roving,
		distribution: () => distribution,
		badgeTone: () => badgeTone,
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
	data-slot="bottom-nav"
	data-distribution={distribution}
	data-disabled={disabled || undefined}
	class={[
		'box wfull min0 select-none bt-sub bg-surface',
		disabled ? 'dim pointer-none' : '',
		className
	]}
	onkeydown={handleKeyDown}
	{...restProps}
>
	<div class={['row ycenter wfull min0 py-xs', gap, BOTTOM_NAV_DISTRIBUTION_CLASS[distribution]]}>
		{@render children?.()}
	</div>
</nav>
