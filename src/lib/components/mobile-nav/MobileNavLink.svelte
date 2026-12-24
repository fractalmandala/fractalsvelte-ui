<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { useMobileNavContext } from './context.js';

	type BaseLinkAttributes = Omit<
		HTMLAnchorAttributes & HTMLButtonAttributes,
		| 'class'
		| 'children'
		| 'href'
		| 'type'
		| 'disabled'
		| 'onclick'
		| 'role'
		| 'value'
		| 'aria-current'
	>;

	export interface MobileNavLinkProps extends BaseLinkAttributes {
		value: string;
		label?: string;
		href?: string;
		badge?: string | number;
		current?: boolean;
		disabled?: boolean;
		closeOnClick?: boolean;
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
		current = false,
		disabled = false,
		closeOnClick = true,
		leading,
		onclick,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: MobileNavLinkProps = $props();

	const nav = useMobileNavContext();

	const isCurrent = $derived(nav.isActive(value, current));

	const classes = $derived.by(() => {
		const items: string[] = [
			'row ycenter gap-sm wfull min0 px-sm py-sm mincurved select-none pointer focus-none weight-500 state-hover'
		];
		if (disabled) items.push('text-muted');
		else if (isCurrent) items.push('bg-panel text-theme');
		else items.push('text-secondary');
		if (className) items.push(String(className));
		return items;
	});

	function handleClick(event: MouseEvent) {
		onclick?.(event);
		if (disabled || event.defaultPrevented) return;
		nav.activate(value);
		if (closeOnClick) nav.close();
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
		aria-current={isCurrent ? 'page' : undefined}
		aria-disabled={disabled || undefined}
		data-slot="mobile-nav-link"
		data-current={isCurrent || undefined}
		class={classes}
		onclick={handleClick}
		{...restProps}
	>
		{@render body()}
	</a>
{:else}
	<button
		type="button"
		bind:this={ref}
		aria-current={isCurrent ? 'page' : undefined}
		aria-disabled={disabled || undefined}
		data-slot="mobile-nav-link"
		data-current={isCurrent || undefined}
		class={classes}
		onclick={handleClick}
		{...restProps}
	>
		{@render body()}
	</button>
{/if}
