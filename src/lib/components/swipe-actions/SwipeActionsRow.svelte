<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronsRight } from '@fractaldesign/icons/lucide';
	import { buildButtonAttrs, buildButtonClasses } from '../../internal/button-props.js';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { useSwipeActionsContext } from './context.js';
	import {
		SWIPE_DEFAULT_THRESHOLD,
		SWIPE_FULL_RATIO,
		swipeClamp,
		swipeRubber,
		SWIPE_VARIANT,
		type SwipeAction,
		type SwipeActionSide,
		type SwipeReveal
	} from './swipe-actions-tokens.js';

	export interface SwipeActionsRowProps
		extends Omit<
			HTMLAttributes<HTMLLIElement>,
			'class' | 'children' | 'value' | 'onfocusin' | 'onkeydown'
		> {
		label: string;
		leading?: SwipeAction[];
		trailing?: SwipeAction[];
		open?: boolean;
		fullSwipe?: boolean;
		threshold?: number;
		onOpenChange?: (open: boolean) => void;
		onSelect?: (action: SwipeAction) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label,
		leading = [],
		trailing = [],
		open = $bindable(false),
		fullSwipe = true,
		threshold = SWIPE_DEFAULT_THRESHOLD,
		onOpenChange,
		onSelect,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: SwipeActionsRowProps = $props();

	const rowId = $props.id();
	const hintId = `${rowId}-hint`;
	const ctx = useSwipeActionsContext();

	let offset = $state(0);
	let revealed = $state<SwipeReveal>(null);
	let dragging = $state(false);
	let leadW = $state(0);
	let trailW = $state(0);
	let contentNode: HTMLDivElement | null = $state(null);
	let toggleNode: HTMLButtonElement | null = $state(null);
	let startX = 0;
	let startOffset = 0;

	const actionCount = $derived(leading.length + trailing.length);
	const restOffset = $derived(-leadW);
	const minOffset = $derived(-leadW - trailW);

	const trackVars = cssVars(() => ({ '--mx': offset }));

	function settle(next: SwipeReveal) {
		revealed = next;
		offset = next === null ? restOffset : next === 'leading' ? 0 : minOffset;
		const nextOpen = next !== null;
		if (open !== nextOpen) {
			open = nextOpen;
			onOpenChange?.(nextOpen);
		}
		if (next === null) ctx.release(rowId);
	}

	function reveal(side: SwipeActionSide) {
		if (side === 'leading' && leading.length === 0) return;
		if (side === 'trailing' && trailing.length === 0) return;
		if (!ctx.claim(rowId)) return;
		settle(side);
	}

	function togglePrimary() {
		if (revealed !== null) {
			settle(null);
			return;
		}
		reveal(trailing.length > 0 ? 'trailing' : 'leading');
	}

	function runAction(action: SwipeAction) {
		onSelect?.(action);
		action.onSelect();
		if (!action.keepRow) settle(null);
	}

	$effect(() => {
		if (revealed !== null && !ctx.isClaimed(rowId)) settle(null);
	});

	$effect(() => {
		if (open && revealed === null) {
			if (actionCount > 0) reveal(trailing.length > 0 ? 'trailing' : 'leading');
			else open = false;
		} else if (!open && revealed !== null) {
			settle(null);
		}
	});

	$effect(() => {
		void leading.length;
		void trailing.length;
		const node = ref;
		if (!node) return;
		let l = 0;
		let t = 0;
		for (const el of Array.from(node.querySelectorAll('[data-swipe-side]'))) {
			const width = (el as HTMLElement).offsetWidth;
			if (el.getAttribute('data-swipe-side') === 'leading') l += width;
			else t += width;
		}
		leadW = l;
		trailW = t;
		if (!dragging) {
			offset = revealed === null ? -l : revealed === 'leading' ? 0 : -(l + t);
		}
	});

	$effect(() => {
		if (revealed === null) return;
		function onDocPointerDown(event: PointerEvent) {
			const node = ref;
			const target = event.target;
			if (!node || !(target instanceof Node)) return;
			if (!node.contains(target)) settle(null);
		}
		document.addEventListener('pointerdown', onDocPointerDown, true);
		return () => document.removeEventListener('pointerdown', onDocPointerDown, true);
	});

	$effect(() => {
		const node = contentNode;
		if (!node) return;

		function onDown(event: PointerEvent) {
			if (actionCount === 0) return;
			const target = event.target as Element | null;
			if (target && typeof target.closest === 'function') {
				if (target.closest('button, a, input, textarea, select, label, [data-no-swipe]')) return;
			}
			dragging = true;
			startX = event.clientX;
			startOffset = offset;
			ctx.claim(rowId);
			node?.setPointerCapture(event.pointerId);
		}

		function onMove(event: PointerEvent) {
			if (!dragging) return;
			const raw = startOffset + (event.clientX - startX);
			if (raw > 0) offset = swipeRubber(raw);
			else if (raw < minOffset) offset = minOffset - swipeRubber(minOffset - raw);
			else offset = swipeClamp(raw, minOffset, 0);
		}

		function onUp(event: PointerEvent) {
			if (!dragging) return;
			dragging = false;
			if (node?.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId);
			const towardLeading = offset > restOffset + threshold;
			const towardTrailing = offset < restOffset - threshold;
			if (towardLeading && leading.length > 0) {
				if (fullSwipe && offset >= restOffset + leadW * SWIPE_FULL_RATIO) {
					const primary = leading[0];
					if (primary) runAction(primary);
				} else reveal('leading');
				return;
			}
			if (towardTrailing && trailing.length > 0) {
				if (fullSwipe && offset <= restOffset - trailW * SWIPE_FULL_RATIO) {
					const primary = trailing[0];
					if (primary) runAction(primary);
				} else reveal('trailing');
				return;
			}
			settle(revealed);
		}

		node.addEventListener('pointerdown', onDown);
		node.addEventListener('pointermove', onMove);
		node.addEventListener('pointerup', onUp);
		node.addEventListener('pointercancel', onUp);
		return () => {
			node.removeEventListener('pointerdown', onDown);
			node.removeEventListener('pointermove', onMove);
			node.removeEventListener('pointerup', onUp);
			node.removeEventListener('pointercancel', onUp);
		};
	});

	$effect(() => {
		const node = ref;
		if (!node) return;

		function onKeydown(event: KeyboardEvent) {
			if (event.key === 'Escape') {
				if (revealed !== null) {
					event.preventDefault();
					settle(null);
					toggleNode?.focus({ preventScroll: true });
				}
				return;
			}
			if (event.key === 'ArrowLeft') {
				if (leading.length === 0) return;
				event.preventDefault();
				if (revealed === 'leading') settle(null);
				else reveal('leading');
				return;
			}
			if (event.key === 'ArrowRight') {
				if (trailing.length === 0) return;
				event.preventDefault();
				if (revealed === 'trailing') settle(null);
				else reveal('trailing');
			}
		}

		node.addEventListener('keydown', onKeydown);
		return () => node.removeEventListener('keydown', onKeydown);
	});

	function onFocusIn(event: FocusEvent & { currentTarget: HTMLDivElement }) {
		const target = event.target as Element | null;
		if (!target || typeof target.closest !== 'function') return;
		const actionNode = target.closest('[data-swipe-side]');
		const side = actionNode?.getAttribute('data-swipe-side');
		if (side === 'leading' || side === 'trailing') reveal(side);
	}
</script>

<li
	bind:this={ref}
	data-slot="swipe-actions-row"
	data-revealed={revealed ?? 'closed'}
	data-dragging={dragging || undefined}
	class={['row', 'overflow-hidden', 'min0', 'wfull', 'mincurved', className]}
	{...restProps}
>
	<div
		class={['row', 'wfull', 'motion', dragging ? '' : 'lift']}
		{@attach trackVars}
		onfocusin={onFocusIn}
	>
		{#each leading as action, index (`leading-${index}-${action.label}`)}
			<button
				type="button"
				data-slot="swipe-actions-action"
				data-swipe-side="leading"
				aria-label={action.label}
				disabled={action.disabled || undefined}
				class={buildButtonClasses({ pad: 'pad-bs', gap: 'gap-xs', class: 'shrink-0' })}
				{...buildButtonAttrs({ variant: SWIPE_VARIANT[action.tone ?? 'neutral'], size: 'h-bs' })}
				onclick={() => runAction(action)}
			>
				{#if action.icon}
					<span aria-hidden="true">{@render action.icon()}</span>
				{/if}
				<span class="truncate">{action.label}</span>
			</button>
		{/each}

		<div
			bind:this={contentNode}
			class={[
				'row ycenter gap-sm wfull shrink-0 min0 pad-sm bg-surface select-none',
				actionCount > 0 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : ''
			]}
			role="group"
			aria-label={label}
			aria-describedby={actionCount > 0 ? hintId : undefined}
			data-slot="swipe-actions-content"
		>
			{@render children?.()}
			{#if actionCount > 0}
				<button
					bind:this={toggleNode}
					type="button"
					data-slot="swipe-actions-toggle"
					aria-label="Toggle actions for {label}"
					aria-expanded={revealed !== null}
					class={buildButtonClasses({ iconOnly: true, gap: 'gap-xs', class: 'shrink-0 text-muted' })}
					{...buildButtonAttrs({ variant: 'ghost', size: 'h-sm' })}
					onclick={togglePrimary}
				>
					<span class={[revealed !== null ? 'rot-180' : '']} aria-hidden="true">
						<Icon icon={luChevronsRight} size={16} />
					</span>
				</button>
				<span id={hintId} class="sr-only">
					Drag sideways to reveal actions, or press the Left and Right arrow keys to toggle them.
					Tab reaches every action, Enter runs it and Escape hides them.
				</span>
			{/if}
		</div>

		{#each trailing as action, index (`trailing-${index}-${action.label}`)}
			<button
				type="button"
				data-slot="swipe-actions-action"
				data-swipe-side="trailing"
				aria-label={action.label}
				disabled={action.disabled || undefined}
				class={buildButtonClasses({ pad: 'pad-bs', gap: 'gap-xs', class: 'shrink-0' })}
				{...buildButtonAttrs({ variant: SWIPE_VARIANT[action.tone ?? 'neutral'], size: 'h-bs' })}
				onclick={() => runAction(action)}
			>
				{#if action.icon}
					<span aria-hidden="true">{@render action.icon()}</span>
				{/if}
				<span class="truncate">{action.label}</span>
			</button>
		{/each}
	</div>
</li>
