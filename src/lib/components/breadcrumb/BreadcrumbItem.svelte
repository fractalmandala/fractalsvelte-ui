<script lang="ts">
	import { untrack } from 'svelte';
	import { Icon } from '@fractaldesign/icons';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { useBreadcrumbContext, type BreadcrumbEntry } from './context.js';
	import { BREADCRUMB_CHEVRON_ICON } from './breadcrumb-tokens.js';

	type BaseItemAttributes = Omit<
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
		| 'onfocus'
	>;

	export interface BreadcrumbItemProps extends BaseItemAttributes {
		value: string;
		label?: string;
		href?: string;
		current?: boolean;
		truncate?: boolean;
		separator?: Snippet;
		disabled?: boolean;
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
		current = false,
		truncate = false,
		separator,
		disabled = false,
		leading,
		onclick,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: BreadcrumbItemProps = $props();

	const uid = $props.id();
	const trail = useBreadcrumbContext();

	const entry: BreadcrumbEntry = {
		id: uid,
		label: () => label ?? value,
		node: () => ref
	};

	$effect(() => {
		const unregister = untrack(() => trail.register(entry));
		return () => untrack(unregister);
	});

	const ordinal = $derived(trail.ordinalOf(uid));
	const total = $derived(trail.total());
	const visible = $derived(trail.visibleAt(ordinal, total));
	const isLast = $derived(total > 0 && ordinal === total - 1);
	const isCurrent = $derived(current || isLast);
	const showSeparator = $derived(visible && ordinal > 0);
	const customSeparator = $derived(separator ?? trail.separator());
	const spacing = $derived(trail.separatorSpacing());
	const isAnchor = $derived(Boolean(href) && !isCurrent && !disabled);

	const classes = $derived.by(() => {
		const items: string[] = [
			href
				? 'row ycenter gap-xs min0 select-none link-plain'
				: 'row ycenter gap-xs min0 select-none bare ta-l'
		];
		if (truncate) items.push('wmin-sm');
		if (disabled) items.push('text-muted pointer-none');
		else if (isCurrent) items.push('weight-600 text-primary');
		else if (isAnchor) items.push('text-secondary');
		else items.push('text-secondary state-hover pointer');
		if (className) items.push(String(className));
		return items;
	});

	function handleClick(event: MouseEvent) {
		onclick?.(event);
		if (disabled && !event.defaultPrevented) event.preventDefault();
	}
</script>

{#snippet body()}
	{#if leading}
		<span class="row xcenter ycenter shrink-0" aria-hidden="true">{@render leading()}</span>
	{/if}
	<span class={['min0', truncate ? 'grow truncate' : '']}>
		{#if children}
			{@render children()}
		{:else}
			{label ?? value}
		{/if}
	</span>
{/snippet}

<li
	class={['row ycenter shrink-0 min0', visible ? '' : 'display-none']}
	data-slot="breadcrumb-item"
	data-ordinal={ordinal}
	data-current={isCurrent || undefined}
	data-hidden-crumb={!visible || undefined}
>
	<span
		class={[
			'text-muted',
			spacing,
			showSeparator ? '' : 'display-none',
			customSeparator ? 'row ycenter' : ''
		]}
		aria-hidden="true"
		data-slot="breadcrumb-separator"
	>
		{#if customSeparator}
			{@render customSeparator()}
		{:else}
			<Icon icon={BREADCRUMB_CHEVRON_ICON} size={14} />
		{/if}
	</span>
	{#if href}
		<a
			{href}
			bind:this={ref}
			aria-current={isCurrent ? 'page' : undefined}
			aria-disabled={disabled || undefined}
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
			disabled={disabled}
			class={classes}
			{...restProps}
		>
			{@render body()}
		</button>
	{/if}
</li>
