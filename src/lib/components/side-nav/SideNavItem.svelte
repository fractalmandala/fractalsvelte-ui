<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import type { ClassValue, HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { useSideNavContext, type SideNavEntry } from './context.js';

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
		| 'title'
	>;

	export interface SideNavItemProps extends BaseItemAttributes {
		value: string;
		label?: string;
		href?: string;
		badge?: string | number;
		disabled?: boolean;
		active?: boolean;
		leading?: Snippet;
		trailing?: Snippet;
		onclick?: (event: MouseEvent) => void;
		title?: string;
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
		trailing,
		onclick,
		title,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: SideNavItemProps = $props();

	const nav = useSideNavContext();

	const entry: SideNavEntry = {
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
	const narrow = $derived(nav.collapsed());
	const tabindex = $derived(nav.tabIndexFor(value));

	const classes = $derived.by(() => {
		const items: string[] = [
			'row ycenter gap-sm wfull min0 px-sm py-sm mincurved select-none pointer focus-none weight-500'
		];
		if (narrow) items.push('xcenter px-xs');
		if (!inert) items.push('state-hover');
		if (inert) items.push('text-muted');
		else if (current) items.push('bg-panel text-theme');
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
	{#if !narrow}
		<span class="grow min0 truncate">
			{#if children}
				{@render children()}
			{:else}
				{label ?? value}
			{/if}
		</span>
		{#if trailing}
			<span class="row ycenter gap-xs shrink-0 text-xs text-muted">{@render trailing()}</span>
		{/if}
		{#if badge !== undefined}
			<span class="row xcenter ycenter round px-xs text-xs bg-panel text-secondary shrink-0 tabular-nums">
				{badge}
			</span>
		{/if}
	{:else}
		<span class="sr-only">{label ?? value}</span>
	{/if}
{/snippet}

{#if href}
	<a
		{href}
		bind:this={ref}
		{tabindex}
		aria-current={current ? 'page' : undefined}
		aria-disabled={inert || undefined}
		title={title ?? (narrow ? label ?? value : undefined)}
		data-slot="side-nav-item"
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
		title={title ?? (narrow ? label ?? value : undefined)}
		data-slot="side-nav-item"
		data-current={current || undefined}
		class={classes}
		onclick={handleClick}
		onfocus={handleFocus}
		{...restProps}
	>
		{@render body()}
	</button>
{/if}
