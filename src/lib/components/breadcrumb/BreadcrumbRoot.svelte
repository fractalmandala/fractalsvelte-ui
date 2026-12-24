<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextSize } from '../../tokens.js';
	import { setBreadcrumbContext, type BreadcrumbEntry } from './context.js';
	import {
		BREADCRUMB_SEPARATOR_SPACINGS,
		BREADCRUMB_ELLIPSIS_ICON,
		BREADCRUMB_TOGGLE_CLASS,
		defaultBreadcrumbSeparatorSpacing,
		type BreadcrumbSeparatorSpacing
	} from './breadcrumb-tokens.js';

	export interface BreadcrumbRootProps
		extends Omit<
			HTMLAttributes<HTMLElement>,
			'class' | 'children' | 'label' | 'value' | 'oninput' | 'onchange' | 'onkeydown'
		> {
		ariaLabel?: string;
		maxItems?: number;
		expanded?: boolean;
		onExpandedChange?: (expanded: boolean) => void;
		expandLabel?: string;
		textSize?: TextSize;
		separator?: Snippet;
		separatorSpacing?: BreadcrumbSeparatorSpacing;
		leading?: Snippet;
		onKeydown?: (event: KeyboardEvent) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		ariaLabel = 'Breadcrumb',
		maxItems = 0,
		expanded = $bindable(false),
		onExpandedChange,
		expandLabel = 'Show full breadcrumb',
		textSize = 'text-sm',
		separator,
		separatorSpacing = defaultBreadcrumbSeparatorSpacing,
		leading,
		onKeydown,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: BreadcrumbRootProps = $props();

	let order = $state<string[]>([]);
	let entries = $state<Map<string, BreadcrumbEntry>>(new Map());

	const total = $derived(order.length);
	const collapsing = $derived(!expanded && maxItems > 1 && total > maxItems);
	const hiddenCount = $derived(collapsing ? Math.max(total - maxItems, 0) : 0);

	function register(entry: BreadcrumbEntry) {
		entries.set(entry.id, entry);
		if (!order.includes(entry.id)) order.push(entry.id);
		return () => {
			if (entries.get(entry.id) === entry) entries.delete(entry.id);
			const at = order.indexOf(entry.id);
			if (at >= 0) order.splice(at, 1);
		};
	}

	function ordinalOf(id: string) {
		return order.indexOf(id);
	}

	function visibleAt(ordinal: number, count: number) {
		if (!collapsing) return true;
		if (ordinal === 0) return true;
		return count - ordinal <= maxItems - 1;
	}

	function expand() {
		expanded = true;
		onExpandedChange?.(true);
	}

	setBreadcrumbContext({
		textSize: () => textSize,
		separator: () => separator,
		separatorSpacing: () => separatorSpacing,
		expanded: () => expanded,
		collapsing: () => collapsing,
		total: () => total,
		ordinalOf,
		visibleAt,
		showToggle: () => collapsing,
		expand,
		register
	});

	function handleKeyDown(event: KeyboardEvent) {
		onKeydown?.(event);
	}
</script>

<nav
	bind:this={ref}
	aria-label={ariaLabel}
	data-slot="breadcrumb"
	data-collapsing={collapsing || undefined}
	class={['row ycenter wrap wfull min0 ta-l', textSize, className]}
	onkeydown={handleKeyDown}
	{...restProps}
>
	<ol class="row ycenter wrap wfull min0">
		{#if leading}
			<li class="row ycenter shrink-0">{@render leading()}</li>
		{/if}
		<li class={collapsing ? BREADCRUMB_TOGGLE_CLASS : 'display-none'}>
			<button
				type="button"
				tabindex={collapsing ? 0 : -1}
				aria-label={hiddenCount > 0 ? `${expandLabel}, ${hiddenCount} hidden` : expandLabel}
				aria-expanded={!collapsing}
				data-hidden-count={collapsing ? hiddenCount : undefined}
				data-slot="breadcrumb-toggle"
				class="row xcenter ycenter bare"
				onclick={expand}
			>
				<Icon icon={BREADCRUMB_ELLIPSIS_ICON} size={14} />
			</button>
		</li>
		{@render children?.()}
	</ol>
</nav>
