<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Gap, TextSize } from '../../tokens.js';
	import { defaultTopNavVariant, type TopNavVariant } from './top-nav-tokens.js';
	import { setTopNavContext, type TopNavEntry } from './context.js';

	export interface TopNavRootProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'onkeydown'> {
		label?: string;
		activeId?: string;
		onActiveChange?: (value: string) => void;
		variant?: TopNavVariant;
		gap?: Gap;
		textSize?: TextSize;
		uppercase?: boolean;
		roving?: boolean;
		disabled?: boolean;
		brand?: Snippet;
		actions?: Snippet;
		onKeydown?: (event: KeyboardEvent) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label = 'Main navigation',
		activeId = $bindable(''),
		onActiveChange,
		variant = defaultTopNavVariant,
		gap = 'gap-lg',
		textSize = 'text-md',
		uppercase = false,
		roving = true,
		disabled = false,
		brand,
		actions,
		onKeydown,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TopNavRootProps = $props();

	let entries = $state<TopNavEntry[]>([]);
	let focusedValue = $state('');

	const usable = $derived(entries.filter((entry) => !entry.disabled()));
	const tabStop = $derived(focusedValue || activeId || usable[0]?.value || '');

	function register(entry: TopNavEntry) {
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

	function focusEntry(entry: TopNavEntry | null) {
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

	setTopNavContext({
		rootDisabled: () => disabled,
		roving: () => roving,
		variant: () => variant,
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
	data-slot="top-nav"
	data-variant={variant}
	data-disabled={disabled || undefined}
	class={[
		'row ycenter wrap wfull min0 select-none',
		gap,
		textSize,
		uppercase ? 'tt-u' : '',
		disabled ? 'dim pointer-none' : '',
		className
	]}
	onkeydown={handleKeyDown}
	{...restProps}
>
	{#if brand}
		<div class="row ycenter gap-sm shrink-0 min0">{@render brand()}</div>
	{/if}
	<div class={['row ycenter wrap min0', gap]}>
		{@render children?.()}
	</div>
	{#if actions}
		<div class="row ycenter gap-sm shrink-0 min0 push-inline">{@render actions()}</div>
	{/if}
</nav>
