<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import type { ClassValue, HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { TOP_NAV_CURRENT_CLASS } from './top-nav-tokens.js';
	import { useTopNavContext, type TopNavEntry } from './context.js';

	type BaseLinkAttributes = Omit<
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

	export interface TopNavLinkProps extends BaseLinkAttributes {
		value: string;
		label?: string;
		href?: string;
		badge?: string | number;
		disabled?: boolean;
		active?: boolean;
		leading?: Snippet;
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
		disabled = false,
		active = false,
		leading,
		onclick,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TopNavLinkProps = $props();

	const nav = useTopNavContext();

	const entry: TopNavEntry = {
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
	const variant = $derived(nav.variant());
	const tabindex = $derived(nav.tabIndexFor(value));

	const classes = $derived.by(() => {
		const items: string[] = [
			'row ycenter gap-xs min0 px-md py-sm mincurved select-none pointer focus-none weight-500'
		];
		if (variant !== 'underline') items.push('state-hover');
		if (inert) items.push('text-muted');
		else if (current) items.push(TOP_NAV_CURRENT_CLASS[variant]);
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
	{#if leading}
		<span class="row xcenter ycenter shrink-0" aria-hidden="true">{@render leading()}</span>
	{/if}
	<span class="grow min0 truncate">
		{#if children}
			{@render children()}
		{:else}
			{label ?? value}
		{/if}
	</span>
	{#if badge !== undefined}
		<span class="row xcenter ycenter round px-xs text-xs bg-panel text-secondary shrink-0 tabular-nums">
			{badge}
		</span>
	{/if}
{/snippet}

{#if href}
	<a
		{href}
		bind:this={ref}
		{tabindex}
		aria-current={current ? 'page' : undefined}
		aria-disabled={inert || undefined}
		data-slot="top-nav-link"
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
		data-slot="top-nav-link"
		data-current={current || undefined}
		class={classes}
		onclick={handleClick}
		onfocus={handleFocus}
		{...restProps}
	>
		{@render body()}
	</button>
{/if}
