<script lang="ts">
	import { untrack } from 'svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		defaultGap,
		type ControlShape,
		type Gap,
		type Size,
		type TextSize,
		type Variant
	} from '../../tokens.js';
	import { setChipGroupContext } from './context.js';
	import type { ChipMeta } from './context.js';

	export interface ChipGroupRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			| 'class'
			| 'children'
			| 'value'
			| 'multiple'
			| 'disabled'
			| 'size'
			| 'label'
			| 'onkeydown'
		> {
		value?: string[];
		onValueChange?: (value: string[]) => void;
		multiple?: boolean;
		label?: string;
		maxVisible?: number;
		variant?: Variant;
		size?: Size;
		shape?: ControlShape;
		textSize?: TextSize;
		gap?: Gap;
		disabled?: boolean;
		onkeydown?: HTMLAttributes<HTMLDivElement>['onkeydown'];
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		value = $bindable<string[]>([]),
		onValueChange,
		multiple = true,
		label,
		maxVisible = Number.POSITIVE_INFINITY,
		variant = 'secondary',
		size = 'h-sm',
		shape = 'mincurved',
		textSize = 'text-sm',
		gap = defaultGap,
		disabled = false,
		onkeydown,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ChipGroupRootProps = $props();

	const MORE = '\u0000more';

	let order = $state<ChipMeta[]>([]);
	let pinned = $state<string[]>(untrack(() => [...value]));
	let expanded = $state(false);
	let focused = $state<string | null>(null);

	const foldable = $derived(
		Number.isFinite(maxVisible) && order.length > Math.max(1, Math.floor(maxVisible))
	);
	const visible = $derived.by(() => {
		if (!foldable || expanded) return order.map((chip) => chip.value);
		const limit = Math.max(1, Math.floor(maxVisible));
		return order
			.filter(
				(chip, position) =>
					position < limit || value.includes(chip.value) || pinned.includes(chip.value)
			)
			.map((chip) => chip.value);
	});
	const hiddenCount = $derived(order.length - visible.length);
	const showMore = $derived(foldable && hiddenCount > 0);
	const tabStopValue = $derived(
		focused !== null && visible.includes(focused)
			? focused
			: (visible.find((item) => value.includes(item)) ?? visible[0] ?? null)
	);

	function registerChip(chipValue: string, node: HTMLElement): () => void {
		untrack(() => {
			order = [...order.filter((chip) => chip.node !== node), { value: chipValue, node }];
		});
		return () => {
			untrack(() => {
				order = order.filter((chip) => chip.node !== node);
			});
		};
	}

	function selected(chipValue: string): boolean {
		return value.includes(chipValue);
	}

	function toggle(chipValue: string) {
		if (disabled) return;
		const on = value.includes(chipValue);
		const result = !multiple
			? on
				? []
				: [chipValue]
			: on
				? value.filter((item) => item !== chipValue)
				: [...value, chipValue];
		value = result;
		onValueChange?.(result);
	}

	function toggleMore() {
		if (expanded) pinned = [...value];
		expanded = !expanded;
	}

	function collapsed(chipValue: string): boolean {
		return foldable && !expanded && !visible.includes(chipValue);
	}

	setChipGroupContext({
		registerChip,
		setFocused: (next) => {
			focused = next;
		},
		selected,
		toggle,
		collapsed,
		tabStop: () => tabStopValue,
		multiple: () => multiple,
		disabled: () => disabled,
		variant: () => variant,
		size: () => size,
		shape: () => shape,
		textSize: () => textSize
	});

	function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLDivElement }) {
		onkeydown?.(event);
		if (event.defaultPrevented) return;
		const host = event.currentTarget;
		const buttons = Array.from(
			host.querySelectorAll<HTMLButtonElement>('button[data-chip]:not([hidden]), button[data-more]')
		);
		const position = buttons.findIndex((button) => button === document.activeElement);
		if (position < 0) return;
		const last = buttons.length - 1;
		const moves: Record<string, number> = {
			ArrowRight: position === last ? 0 : position + 1,
			ArrowDown: position === last ? 0 : position + 1,
			ArrowLeft: position === 0 ? last : position - 1,
			ArrowUp: position === 0 ? last : position - 1,
			Home: 0,
			End: last
		};
		if (!(event.key in moves)) return;
		event.preventDefault();
		buttons[moves[event.key]]?.focus();
	}
</script>

<div
	bind:this={ref}
	data-slot="chip-group-root"
	role="group"
	aria-label={label}
	aria-disabled={disabled ? 'true' : undefined}
	class={['row', 'wrap', gap, 'min0', className]}
	{...restProps}
	onkeydown={handleKeydown}
>
	{@render children?.()}
	{#if showMore}
		<button
			type="button"
			data-more=""
			data-slot="chip-group-more"
			data-variant="ghost"
			data-size={size}
			data-shape={shape}
			data-text-size={textSize}
			aria-expanded={expanded}
			tabindex={tabStopValue === MORE ? 0 : -1}
			class={['tag', 'row', 'ycenter', 'gap-xs', 'pointer', 'focus-ring', 'press', 'weight-500', 'select-none', 'shrink-0']}
			onclick={toggleMore}
			onfocus={() => (focused = MORE)}
		>
			{expanded ? 'Show less' : `+${hiddenCount} more`}
		</button>
	{/if}
</div>
