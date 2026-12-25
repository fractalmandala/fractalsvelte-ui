<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import type { ClassValue, HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { BOTTOM_NAV_BADGE_TONE_CLASS, type BottomNavBadgeTone } from './bottom-nav-tokens.js';
	import { useBottomNavContext, type BottomNavEntry } from './context.js';

	type BaseItemAttributes = Omit<
		HTMLAnchorAttributes & HTMLButtonAttributes,
		| 'class'
		| 'children'
		| 'href'
		| 'type'
		| 'disabled'
		| 'onclick'
		| 'tabindex'
		| 'role'
		| 'value'
		| 'aria-current'
		| 'onfocus'
	>;

	export interface BottomNavItemProps extends BaseItemAttributes {
		value: string;
		label?: string;
		href?: string;
		badge?: string | number;
		badgeTone?: BottomNavBadgeTone;
		disabled?: boolean;
		active?: boolean;
		icon?: Snippet;
		onclick?: (event: MouseEvent) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		value,
		label,
		href,
		badge,
		badgeTone,
		disabled = false,
		active = false,
		icon,
		onclick,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: BottomNavItemProps = $props();

	const nav = useBottomNavContext();

	const entry: BottomNavEntry = {
		get value() { return value; },
		label: () => label ?? value,
		disabled: () => disabled || nav.rootDisabled(),
		node: () => ref
	};

	$effect(() => {
		const unregister = untrack(() => nav.register(entry));
		return () => untrack(unregister);
	});

	const inert = $derived(disabled || nav.rootDisabled());
	const current = $derived(nav.isCurrent(value, active));
	const tabindex = $derived(nav.tabIndexFor(value));
	const tone = $derived(BOTTOM_NAV_BADGE_TONE_CLASS[badgeTone ?? nav.badgeTone()]);

	const classes = $derived.by(() => {
		const items: string[] = [
			'box xcenter ycenter gap-xs min0 wmin0 px-md py-xs mincurved select-none pointer focus-none'
		];
		if (!inert) items.push('state-hover');
		if (inert) items.push('text-muted');
		else if (current) items.push('text-theme');
		else items.push('text-secondary');
		if (className) items.push(String(className));
		return items;
	});

	function handleClick(event: MouseEvent) {
		onclick?.(event);
		if (inert) {
			event.preventDefault();
			return;
		}
		if (!event.defaultPrevented) nav.activate(value);
	}

	function handleFocus() {
		if (!inert) nav.setFocused(value);
	}
</script>

{#snippet body()}
	<span class="row ycenter gap-xs shrink-0">
		{#if icon}
			<span class="row xcenter ycenter" aria-hidden="true">{@render icon()}</span>
		{/if}
		{#if badge !== undefined}
			<span class={['row xcenter ycenter round px-xs text-xs tabular-nums', tone]}>{badge}</span>
		{/if}
	</span>
	<span class="row xcenter min0 truncate text-sm weight-500">
		{#if children}
			{@render children()}
		{:else}
			{label ?? value}
		{/if}
	</span>
{/snippet}

{#if href}
	<a
		{href}
		bind:this={ref}
		{tabindex}
		aria-current={current ? 'page' : undefined}
		aria-disabled={inert || undefined}
		data-slot="bottom-nav-item"
		data-current={current || undefined}
		class={classes}
		onclick={handleClick}
		onfocus={handleFocus}
		{...restProps}
	>
		{@render body()}
	</a>
{:else}
	<button
		type="button"
		bind:this={ref}
		{tabindex}
		aria-current={current ? 'page' : undefined}
		aria-disabled={inert || undefined}
		data-slot="bottom-nav-item"
		data-current={current || undefined}
		class={classes}
		onclick={handleClick}
		onfocus={handleFocus}
		{...restProps}
	>
		{@render body()}
	</button>
{/if}
