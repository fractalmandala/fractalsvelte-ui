<script lang="ts">
	import { untrack } from 'svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, InlineSurface, Size, TextColor, TextSize } from '../../tokens.js';
	import { setNumberFieldContext, type NumberFieldState } from './context.js';
	import NumberFieldDecrement from './NumberFieldDecrement.svelte';
	import NumberFieldIncrement from './NumberFieldIncrement.svelte';
	import NumberFieldInput from './NumberFieldInput.svelte';

	export interface NumberFieldFormatOptions {
		minimumFractionDigits?: number;
		maximumFractionDigits?: number;
		useGrouping?: boolean;
	}

	export type NumberFieldAffix = string | ((value: number | null) => string);

	export interface NumberFieldRootProps
		extends Omit<
			HTMLAttributes<HTMLSpanElement>,
			'class' | 'children' | 'value' | 'oninput' | 'onchange' | 'prefix' | 'suffix'
		> {
		value?: number | null;
		defaultValue?: number | null;
		min?: number;
		max?: number;
		step?: number;
		largeStep?: number;
		locale?: string;
		formatOptions?: NumberFieldFormatOptions;
		prefix?: NumberFieldAffix;
		suffix?: NumberFieldAffix;
		placeholder?: string;
		align?: 'start' | 'center' | 'end';
		disabled?: boolean;
		readonly?: boolean;
		invalid?: boolean;
		required?: boolean;
		name?: string;
		id?: string;
		size?: Size;
		shape?: ControlShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		onValueChange?: (value: number | null) => void;
		ref?: HTMLSpanElement | null;
		inputRef?: HTMLInputElement | null;
		class?: ClassValue;
		fieldClass?: ClassValue;
		children?: Snippet<[NumberFieldState]>;
	}

	let {
		value = $bindable(undefined),
		defaultValue = null,
		min = Number.NEGATIVE_INFINITY,
		max = Number.POSITIVE_INFINITY,
		step: stepProp = 1,
		largeStep,
		locale = 'en-US',
		formatOptions,
		prefix,
		suffix,
		placeholder,
		align = 'start',
		disabled = false,
		readonly = false,
		invalid = false,
		required = false,
		name,
		id,
		size = 'h-lg',
		shape = 'mincurved',
		surface,
		textSize = 'text-sm',
		textColor = 'text-primary',
		onValueChange,
		ref = $bindable(null),
		inputRef = $bindable(null),
		class: className,
		fieldClass,
		children: customChildren,
		...restProps
	}: NumberFieldRootProps = $props();

	const fallbackId = $props.id();
	const generatedId = $derived(id ?? `${fallbackId}-number`);

	let internal = $state<number | null>(untrack(() => defaultValue ?? null));
	let draft = $state('');
	let editing = $state(false);
	let announcement = $state('');
	let holdTimer: ReturnType<typeof setTimeout> | undefined = undefined;
	let holdCount = 0;
	let pressed = $state(0);

	const current = $derived(value === undefined ? internal : value);
	const step = $derived(stepProp > 0 ? stepProp : 1);
	const large = $derived(largeStep ?? step * 10);
	const base = $derived(Number.isFinite(min) ? min : 0);
	const decimals = $derived(
		Math.max(decimalCount(step), Number.isFinite(min) ? decimalCount(min) : 0)
	);
	const minFraction = $derived(formatOptions?.minimumFractionDigits ?? decimals);
	const maxFraction = $derived(
		Math.max(minFraction, formatOptions?.maximumFractionDigits ?? decimals)
	);
	const formatter = $derived(
		new Intl.NumberFormat(locale, {
			minimumFractionDigits: minFraction,
			maximumFractionDigits: maxFraction,
			useGrouping: formatOptions?.useGrouping ?? true,
			numberingSystem: 'latn'
		})
	);
	const separators = $derived.by(() => {
		const parts = new Intl.NumberFormat(locale).formatToParts(1234567.5);
		return {
			group: parts.find((part) => part.type === 'group')?.value ?? ',',
			decimal: parts.find((part) => part.type === 'decimal')?.value ?? '.'
		};
	});
	const display = $derived(current === null ? '' : formatter.format(current));
	const shown = $derived((editing ? parse(draft) : null) ?? current);
	const prefixText = $derived(affixText(prefix, shown));
	const suffixText = $derived(affixText(suffix, shown));
	const allowNegative = $derived(Number.isFinite(min) && min < 0);
	const alignClass = $derived(
		align === 'center' ? 'ta-c' : align === 'end' ? 'ta-r' : 'ta-l'
	);
	const inputMode = $derived(
		allowNegative ? 'text' : decimals > 0 || maxFraction > 0 ? 'decimal' : 'numeric'
	);
	const hiddenValue = $derived(current === null ? '' : String(current));

	$effect(() => () => stopHold());

	function decimalCount(n: number): number {
		return (String(n).split('.')[1] ?? '').length;
	}

	function escapePattern(text: string): string {
		return text.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&');
	}

	function affixText(affix: NumberFieldAffix | undefined, at: number | null): string {
		if (affix === undefined) return '';
		return typeof affix === 'function' ? affix(at) : affix;
	}

	function roundValue(next: number): number {
		const fixed = Number(next.toFixed(Math.max(decimals, 6)));
		return Number.isFinite(fixed) ? fixed : next;
	}

	function clampValue(next: number): number {
		return Math.min(max, Math.max(min, next));
	}

	function snapValue(next: number): number {
		return roundValue(base + Math.round((next - base) / step) * step);
	}

	function stepFrom(from: number, steps: number): number {
		const index = (from - base) / step;
		const aligned =
			steps > 0
				? Math.floor(index + 1e-7) + steps
				: Math.ceil(index - 1e-7) + steps;
		return roundValue(base + aligned * step);
	}

	function parse(text: string): number | null {
		const normalized = text
			.split(separators.group)
			.join('')
			.replace(separators.decimal, '.')
			.replace(/[^0-9.-]/g, '');
		if (!/[0-9]/.test(normalized)) return null;
		const parsed = Number(normalized);
		return Number.isFinite(parsed) ? parsed : null;
	}

	function spoken(next: number | null): string {
		if (next === null) return '';
		return `${affixText(prefix, next)}${formatter.format(next)}${affixText(suffix, next)}`.trim();
	}

	function commit(next: number | null, announceLimit = false): boolean {
		if (next !== null && !Number.isFinite(next)) return false;
		let settled = next;
		if (settled !== null) {
			const clamped = clampValue(settled);
			if (clamped !== settled) {
				settled = clamped;
				announcement = `${spoken(clamped)} ${clamped === max ? 'is the maximum' : 'is the minimum'}`;
			} else if (announceLimit) {
				announcement = `${spoken(clamped)} ${clamped === max ? 'is the maximum' : 'is the minimum'}`;
			}
		}
		if (settled === current) return false;
		internal = settled;
		value = settled;
		onValueChange?.(settled);
		return true;
	}

	function nudge(toward: 1 | -1, amount: number): boolean {
		if (disabled || readonly) return false;
		if (current === null) return commit(clampValue(toward > 0 ? step : -step));
		const atEdge = atLimit(toward);
		if (atEdge) {
			announcement = `${spoken(current)} ${toward > 0 ? 'is the maximum' : 'is the minimum'}`;
			return false;
		}
		const moved = stepFrom(current, Math.max(1, Math.round(amount / step)) * toward);
		return commit(moved);
	}

	function atLimit(toward: 1 | -1): boolean {
		if (current === null) return false;
		return toward > 0 ? current >= max : current <= min;
	}

	function startHold(toward: 1 | -1, amount = step) {
		stopHold();
		commitDraft();
		if (disabled || readonly) return;
		pressed = toward;
		holdCount = 0;
		const moved = nudge(toward, amount);
		if (!moved) return;
		const tick = () => {
			if (!nudge(toward, amount)) {
				stopHold();
				return;
			}
			holdCount += 1;
			holdTimer = setTimeout(tick, Math.max(40, 160 * 0.85 ** holdCount));
		};
		holdTimer = setTimeout(tick, 420);
	}

	function stopHold() {
		if (holdTimer !== undefined) {
			clearTimeout(holdTimer);
			holdTimer = undefined;
		}
		pressed = 0;
	}

	function stepOnce(toward: 1 | -1) {
		commitDraft();
		if (disabled || readonly) return;
		nudge(toward, step);
	}

	function filterDraft(raw: string): string {
		const allowed = new RegExp(
			`[^0-9${escapePattern(separators.group)}${decimals > 0 || maxFraction > 0 ? escapePattern(separators.decimal) : ''}${allowNegative ? '\\-' : ''}]`,
			'g'
		);
		return raw.replace(allowed, '');
	}

	function handleInput(event: Event & { currentTarget: HTMLInputElement }) {
		const next = filterDraft(event.currentTarget.value);
		draft = next;
		editing = true;
		const parsed = parse(next);
		if (parsed !== null && parsed >= min && parsed <= max && snapValue(parsed) === parsed) {
			commit(parsed);
		}
	}

	function commitDraft() {
		if (!editing) return;
		editing = false;
		const parsed = parse(draft);
		if (parsed === null) {
			commit(null);
			return;
		}
		commit(snapValue(parsed));
	}

	function handleKeyDown(event: KeyboardEvent & { currentTarget: HTMLInputElement }) {
		const moves: Record<string, [1 | -1, number] | undefined> = {
			ArrowUp: [1, event.shiftKey ? large : step],
			ArrowDown: [-1, event.shiftKey ? large : step],
			PageUp: [1, large],
			PageDown: [-1, large]
		};
		const move = moves[event.key];
		if (move) {
			event.preventDefault();
			if (!event.repeat) startHold(move[0], move[1]);
			return;
		}
		if (!editing && event.key === 'Home' && Number.isFinite(min)) {
			event.preventDefault();
			commit(min);
			return;
		}
		if (!editing && event.key === 'End' && Number.isFinite(max)) {
			event.preventDefault();
			commit(max);
			return;
		}
		if (event.key === 'Enter') {
			if (editing) {
				event.preventDefault();
				commitDraft();
				const end = event.currentTarget.value.length;
				event.currentTarget.setSelectionRange(end, end);
			} else {
				event.preventDefault();
				event.currentTarget.select();
			}
			return;
		}
		if (event.key === 'Escape' && editing) {
			event.preventDefault();
			editing = false;
			draft = '';
		}
	}

	function handleKeyUp(event: KeyboardEvent) {
		if (/^(Arrow(Up|Down)|Page(Up|Down))$/.test(event.key)) stopHold();
	}

	function handleCommit() {
		stopHold();
		commitDraft();
	}

	function attachInput(el: HTMLInputElement | null) {
		inputRef = el;
	}

	setNumberFieldContext({
		inputId: () => generatedId,
		display: () => display,
		draft: () => draft,
		editing: () => editing,
		numeric: () => current,
		valueText: () => spoken(current),
		disabled: () => disabled,
		readonlyValue: () => readonly,
		requiredValue: () => required,
		nameValue: () => name,
		placeholderValue: () => placeholder,
		invalidValue: () => invalid,
		hasMin: () => Number.isFinite(min),
		hasMax: () => Number.isFinite(max),
		minValue: () => min,
		maxValue: () => max,
		stepValue: () => step,
		largeStepValue: () => large,
		inputMode: () => inputMode,
		prefixText: () => prefixText,
		suffixText: () => suffixText,
		hasPrefix: () => prefix !== undefined,
		hasSuffix: () => suffix !== undefined,
		textSizeValue: () => textSize,
		textColorValue: () => textColor,
		alignClassValue: () => alignClass,
		pressedValue: () => pressed,
		atLimit: (toward) => atLimit(toward),
		attachInput,
		handleInput,
		handleKeyDown,
		handleKeyUp,
		handleCommit,
		startHold: (toward, amount) => startHold(toward, amount),
		stopHold,
		stepOnce
	});

	const defaultState = $derived<NumberFieldState>({
		value: current,
		formatted: display,
		editing,
		disabled,
		empty: current === null
	});
</script>

<span
	bind:this={ref}
	data-slot="number-field"
	data-size={size}
	data-shape={shape}
	data-disabled={disabled || undefined}
	data-readonly={readonly || undefined}
	data-invalid={invalid || undefined}
	class={['field border bg-input px-xs row ycenter gap-xs wfull', surface, fieldClass, className]}
	{...restProps}
>
	{#if customChildren}
		{@render customChildren(defaultState)}
	{:else}
		<NumberFieldDecrement />
		<span class="row ycenter gap-xs grow min0">
			{#if prefix !== undefined}
				<span class="text-muted shrink-0 select-none" data-text-size={textSize}>{prefixText}</span>
			{/if}
			<NumberFieldInput />
			{#if suffix !== undefined}
				<span class="text-muted shrink-0 select-none" data-text-size={textSize}>{suffixText}</span>
			{/if}
		</span>
		<NumberFieldIncrement />
	{/if}
	{#if name}
		<input type="hidden" {name} value={hiddenValue} />
	{/if}
</span>
<span class="sr-only" aria-live="polite" aria-atomic="true">{announcement}</span>
