<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck, luChevronDown, luSearch, luX } from '@fractaldesign/icons/lucide';
	import { tick, untrack } from 'svelte';
	import type { ClassValue, HTMLInputAttributes } from 'svelte/elements';
	import { Field } from '../field/index.js';
	import { Label } from '../label/index.js';
	import type { ControlShape, InlineSurface, Size, TextColor, TextSize } from '../../tokens.js';
	import type { PhoneCountry, PhoneInputDetails } from './phone-input-tokens.js';
	import {
		clip,
		caretAfterDigits,
		detailsOf,
		digitize,
		flagEmoji,
		formatNational,
		lengthCopy,
		lookup,
		matchesQuery,
		PHONE_COUNTRIES,
		resolveInternational,
		scopeOf,
		statusOf,
		toE164
	} from './phone-input-tokens.js';

	export interface PhoneInputRootProps
		extends Omit<
			HTMLInputAttributes,
			'class' | 'value' | 'type' | 'size' | 'disabled' | 'required' | 'name' | 'placeholder' | 'onblur'
		> {
		value?: string;
		defaultValue?: string;
		onValueChange?: (value: string, details: PhoneInputDetails) => void;
		country?: string;
		defaultCountry?: string;
		onCountryChange?: (iso: string) => void;
		countries?: string[];
		preferredCountries?: string[];
		label?: string;
		hideLabel?: boolean;
		description?: string;
		error?: string;
		validate?: boolean;
		placeholder?: string;
		disabled?: boolean;
		required?: boolean;
		name?: string;
		size?: Size;
		shape?: ControlShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		onBlur?: (event: FocusEvent & { currentTarget: HTMLInputElement }) => void;
		ref?: HTMLInputElement | null;
		class?: ClassValue;
		fieldClass?: ClassValue;
		wrapperClass?: ClassValue;
	}

	let {
		value = $bindable(''),
		defaultValue = '',
		onValueChange,
		country = $bindable(undefined),
		defaultCountry = 'US',
		onCountryChange,
		countries,
		preferredCountries = ['US', 'GB', 'IN'],
		label,
		hideLabel = false,
		description,
		error,
		validate = true,
		placeholder,
		disabled = false,
		required = false,
		name,
		size = 'h-lg',
		shape = 'mincurved',
		surface,
		textSize = 'text-sm',
		textColor = 'text-primary',
		onBlur,
		ref = $bindable(null),
		class: className,
		fieldClass,
		wrapperClass,
		...restProps
	}: PhoneInputRootProps = $props();

	const fallbackId = $props.id();
	const controlId = $derived(`${fallbackId}-number`);
	const listId = $derived(`${fallbackId}-countries`);
	const searchId = $derived(`${fallbackId}-search`);
	const hintId = $derived(`${fallbackId}-description`);
	const errorId = $derived(`${fallbackId}-error`);

	const pool = $derived(scopeOf(countries));
	const fallbackEntry = $derived(lookup(defaultCountry) ?? pool[0] ?? PHONE_COUNTRIES[0]);

	function initial(): { iso: string; digits: string } {
		const seed = value || defaultValue;
		const parsed = resolveInternational(seed, pool);
		if (parsed) return { iso: parsed.country.iso, digits: parsed.national };
		return { iso: country ?? fallbackEntry.iso, digits: '' };
	}

	let internalIso = $state(untrack(initial).iso);
	let internalDigits = $state<string>(untrack(initial).digits);
	let seenValue = $state<string>(untrack(() => value));
	let touched = $state(false);
	let open = $state(false);
	let query = $state('');
	let activeKey = $state<string | null>(null);
	let announcement = $state('');
	let pendingCaret: number | null = null;
	let searchEl = $state<HTMLInputElement | null>(null);
	let rootEl = $state<HTMLDivElement | null>(null);
	const rowNodes = new Map<string, HTMLElement>();

	const iso = $derived(country ?? internalIso);
	const entry = $derived(lookup(iso) ?? fallbackEntry);
	const digits = $derived(internalDigits);
	const formatted = $derived(formatNational(entry, digits));
	const e164 = $derived(toE164(entry, digits));
	const status = $derived(statusOf(entry, digits));
	const builtIn = $derived(
		validate && touched && (status === 'incomplete' || status === 'too-long')
			? `${entry.name} numbers use ${lengthCopy(entry)} digits`
			: undefined
	);
	const message = $derived(error ?? builtIn);
	const invalid = $derived(Boolean(message));
	const placeholderText = $derived(
		placeholder ?? formatNational(entry, `${entry.trunk}${entry.example}`)
	);

	const sections = $derived.by(() => {
		const sorted = [...pool].sort((a, b) => a.name.localeCompare(b.name));
		const needle = query.trim().toLowerCase();
		if (needle) {
			const hits = sorted.filter((candidate) => matchesQuery(candidate, needle));
			return [{ key: 'results', label: undefined, rows: hits.map((candidate) => ({ key: `q-${candidate.iso}`, entry: candidate })) }];
		}
		const preferred = preferredCountries
			.map((code) => pool.find((candidate) => candidate.iso === code))
			.filter((candidate): candidate is PhoneCountry => Boolean(candidate));
		const all = {
			key: 'all',
			label: preferred.length ? 'All countries' : undefined,
			rows: sorted.map((candidate) => ({ key: `a-${candidate.iso}`, entry: candidate }))
		};
		if (!preferred.length) return [all];
		return [
			{
				key: 'preferred',
				label: 'Suggested',
				rows: preferred.map((candidate) => ({ key: `p-${candidate.iso}`, entry: candidate }))
			},
			all
		];
	});
	const rows = $derived(sections.flatMap((section) => section.rows));
	const focusedKey = $derived(activeKey && rows.some((row) => row.key === activeKey) ? activeKey : rows[0]?.key ?? null);

	$effect(() => {
		const next = value;
		if (next === seenValue) return;
		seenValue = next;
		if (next !== e164) {
			const parsed = resolveInternational(next, pool);
			if (parsed) {
				internalIso = parsed.country.iso;
				internalDigits = parsed.national;
			} else {
				internalDigits = '';
			}
		}
	});

	$effect(() => {
		const capped = clip(entry, internalDigits);
		if (capped !== internalDigits) internalDigits = capped;
	});

	$effect(() => {
		void digits;
		const count = pendingCaret;
		pendingCaret = null;
		if (count === null || !ref) return;
		if (typeof document !== 'undefined' && document.activeElement !== ref) return;
		const position = caretAfterDigits(ref.value, count);
		ref.setSelectionRange(position, position);
	});

	$effect(() => {
		if (!open || typeof document === 'undefined') return;
		const onPointerDown = (event: PointerEvent) => {
			if (rootEl && !rootEl.contains(event.target as Node)) closeList(null);
		};
		document.addEventListener('pointerdown', onPointerDown);
		return () => document.removeEventListener('pointerdown', onPointerDown);
	});

	$effect(() => {
		if (!open || !focusedKey) return;
		rowNodes.get(focusedKey)?.scrollIntoView({ block: 'nearest' });
	});

	function setNumber(nextDigits: string, caretCount: number | null, next?: PhoneCountry) {
		const at = next ?? entry;
		const capped = clip(at, nextDigits);
		pendingCaret = caretCount === null ? null : Math.min(caretCount, digitize(capped).length);
		if (at.iso !== iso) {
			internalIso = at.iso;
			country = at.iso;
			onCountryChange?.(at.iso);
		}
		internalDigits = capped;
		const details = detailsOf(at, capped);
		value = toE164(at, capped);
		seenValue = value;
		onValueChange?.(value, details);
	}

	function onNumberInput(event: Event & { currentTarget: HTMLInputElement }) {
		const raw = event.currentTarget.value;
		if (raw.includes('+') || (/^\s*00/.test(raw) && digitize(raw).length > 6)) {
			const parsed = resolveInternational(raw.slice(Math.max(0, raw.indexOf('+'))), pool);
			if (parsed && parsed.national) {
				if (parsed.country.iso !== iso) announcement = `Country set to ${parsed.country.name}`;
				setNumber(parsed.national, digitize(parsed.national).length, parsed.country);
				event.currentTarget.value = formatNational(parsed.country, parsed.national);
				return;
			}
		}
		const caret = event.currentTarget.selectionStart ?? raw.length;
		const typed = digitize(raw);
		setNumber(typed, digitize(raw.slice(0, caret)).length);
		event.currentTarget.value = formatNational(entry, internalDigits);
	}

	function onNumberKeyDown(event: KeyboardEvent & { currentTarget: HTMLInputElement }) {
		if (event.key === '+' && !event.metaKey && !event.ctrlKey) {
			event.preventDefault();
			openList('+');
			return;
		}
		const input = event.currentTarget;
		const start = input.selectionStart ?? 0;
		const end = input.selectionEnd ?? 0;
		if (start !== end || event.metaKey || event.ctrlKey || event.altKey) return;
		if (event.key === 'Backspace' && start > 0 && !/\d/.test(input.value[start - 1])) {
			event.preventDefault();
			const index = digitize(input.value.slice(0, start)).length;
			if (index > 0) setNumber(digits.slice(0, index - 1) + digits.slice(index), index - 1);
			return;
		}
		if (event.key === 'Delete' && start < input.value.length && !/\d/.test(input.value[start])) {
			event.preventDefault();
			const index = digitize(input.value.slice(0, start)).length;
			setNumber(digits.slice(0, index) + digits.slice(index + 1), index);
		}
	}

	function onNumberPaste(event: ClipboardEvent & { currentTarget: HTMLInputElement }) {
		const text = event.clipboardData?.getData('text');
		if (!text) return;
		event.preventDefault();
		const parsed = /^\s*(\+|00)/.test(text) ? resolveInternational(text, pool) : null;
		if (parsed && parsed.national) {
			if (parsed.country.iso !== iso) announcement = `Country set to ${parsed.country.name}`;
			setNumber(parsed.national, digitize(parsed.national).length, parsed.country);
			return;
		}
		let pasted = digitize(text);
		if (pasted.startsWith(entry.dial) && pasted.length > clip(entry, pasted).length) {
			pasted = pasted.slice(entry.dial.length);
		}
		const input = event.currentTarget;
		const before = digitize(input.value.slice(0, input.selectionStart ?? 0)).length;
		const selected = digitize(input.value.slice(0, input.selectionEnd ?? 0)).length;
		setNumber(digits.slice(0, before) + pasted + digits.slice(selected), before + pasted.length);
	}

	function onNumberBlur(event: FocusEvent & { currentTarget: HTMLInputElement }) {
		touched = true;
		const next = event.relatedTarget as Node | null;
		if (open && next && rootEl && !rootEl.contains(next)) closeList(null);
		onBlur?.(event);
	}

	function openList(seed = '') {
		if (disabled || open) return;
		query = seed;
		activeKey = null;
		announcement = '';
		open = true;
		focusAfterRender('search');
	}

	function closeList(target: 'trigger' | 'number' | null) {
		open = false;
		query = '';
		if (target === 'number') focusAfterRender('number');
		if (target === 'trigger') focusAfterRender('trigger');
	}

	let triggerEl: HTMLButtonElement | null = null;

	function focusAfterRender(target: 'search' | 'trigger' | 'number') {
		void tick().then(() => {
			if (target === 'search') searchEl?.focus({ preventScroll: true });
			if (target === 'trigger') triggerEl?.focus({ preventScroll: true });
			if (target === 'number') ref?.focus({ preventScroll: true });
		});
	}

	function pickRow(at: PhoneCountry) {
		if (at.iso !== iso) {
			setNumber(digits, digitize(digits).length, at);
			announcement = `${at.name}, plus ${at.dial}`;
		}
		closeList('number');
	}

	function moveActive(step: number) {
		const index = rows.findIndex((row) => row.key === focusedKey);
		const nextRow = rows[Math.min(rows.length - 1, Math.max(0, index + step))];
		activeKey = nextRow?.key ?? null;
	}

	function onSearchKeyDown(event: KeyboardEvent) {
		switch (event.key) {
			case 'ArrowDown':
				event.preventDefault();
				moveActive(1);
				return;
			case 'ArrowUp':
				event.preventDefault();
				moveActive(-1);
				return;
			case 'PageDown':
				event.preventDefault();
				moveActive(8);
				return;
			case 'PageUp':
				event.preventDefault();
				moveActive(-8);
				return;
			case 'Home':
				event.preventDefault();
				activeKey = rows[0]?.key ?? null;
				return;
			case 'End':
				event.preventDefault();
				activeKey = rows[rows.length - 1]?.key ?? null;
				return;
			case 'Enter': {
				event.preventDefault();
				const row = rows.find((candidate) => candidate.key === focusedKey);
				if (row) pickRow(row.entry);
				return;
			}
			case 'Escape':
				event.preventDefault();
				event.stopPropagation();
				closeList('trigger');
				return;
			case 'Tab':
				closeList(null);
				return;
		}
	}

	function onTriggerKeyDown(event: KeyboardEvent) {
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			openList('');
			return;
		}
		if (event.key.length === 1 && event.key !== ' ' && !event.metaKey && !event.ctrlKey && !event.altKey) {
			event.preventDefault();
			openList(event.key);
		}
	}

	function onQueryInput(event: Event & { currentTarget: HTMLInputElement }) {
		query = event.currentTarget.value;
		activeKey = null;
		const needle = query.trim().toLowerCase();
		if (!needle) {
			announcement = '';
			return;
		}
		const count = pool.filter((candidate) => matchesQuery(candidate, needle)).length;
		announcement = count ? `${count} ${count === 1 ? 'country' : 'countries'}` : 'No matches';
	}

	function clearQuery() {
		query = '';
		activeKey = null;
		announcement = '';
		void tick().then(() => searchEl?.focus({ preventScroll: true }));
	}

	function registerRow(node: HTMLElement, key: string) {
		rowNodes.set(key, node);
		return {
			destroy() {
				rowNodes.delete(key);
			}
		};
	}

	const describedBy = $derived(
		[description ? hintId : undefined, message ? errorId : undefined].filter(Boolean).join(' ') || undefined
	);
</script>

<div
	bind:this={rootEl}
	data-slot="phone-input"
	data-open={open || undefined}
	class={['box wfull gap-xs', wrapperClass]}
>
	{#if label}
		<Label.Root for={controlId} class={hideLabel ? 'sr-only' : undefined} textSize={textSize}>{label}</Label.Root>
	{/if}

	<span
		data-slot="phone-input-field"
		data-size={size}
		data-shape={shape}
		data-invalid={invalid || undefined}
		class={['field border bg-input px-sm row ycenter gap-xs wfull', surface, fieldClass]}
	>
		<button
			bind:this={triggerEl}
			type="button"
			disabled={disabled}
			inert={open}
			aria-haspopup="listbox"
			aria-expanded={open}
			aria-controls={listId}
			aria-label={`Country: ${entry.name}, plus ${entry.dial}`}
			data-slot="phone-input-trigger"
			class={['bare row ycenter gap-xs shrink-0 px-xs mincurved select-none press focus-ring text-primary', open ? 'bg-panel' : '']}
			onclick={() => (open ? closeList('trigger') : openList(''))}
			onkeydown={onTriggerKeyDown}
		>
			<span class="select-none" aria-hidden="true">{flagEmoji(entry.iso)}</span>
			<span class="font-mono text-xs">+{entry.dial}</span>
			<span class="text-muted shrink-0"><Icon icon={luChevronDown} size={13} /></span>
		</button>

		<input
			bind:this={ref}
			id={controlId}
			type="tel"
			inputmode="tel"
			autocomplete="tel"
			value={formatted}
			placeholder={placeholderText}
			disabled={disabled}
			required={required}
			aria-invalid={invalid ? 'true' : undefined}
			aria-describedby={describedBy}
			aria-label={hideLabel && label ? label : undefined}
			data-slot="phone-input-number"
			data-text-size={textSize}
			class={['input wfull hfull min0 font-mono', textColor, className]}
			oninput={onNumberInput}
			onkeydown={onNumberKeyDown}
			onpaste={onNumberPaste}
			onblur={onNumberBlur}
			{...restProps}
		/>

		{#if status === 'valid'}
			<span class="text-success shrink-0" aria-hidden="true"><Icon icon={luCheck} size={15} /></span>
		{/if}
	</span>

	{#if open}
		<div data-slot="phone-input-picker" class="box wfull border modern overflow-hidden bg-surface">
			<div class="row ycenter gap-xs px-sm py-xs bb-sub bg-panel min0">
				<span class="text-muted shrink-0"><Icon icon={luSearch} size={14} /></span>
				<input
					bind:this={searchEl}
					id={searchId}
					type="text"
					role="combobox"
					aria-label="Search countries or calling codes"
					aria-expanded={open}
					aria-controls={listId}
					aria-autocomplete="list"
					aria-activedescendant={focusedKey ? `${fallbackId}-option-${focusedKey}` : undefined}
					placeholder="Country or +code"
					class="input wfull hfull min0 text-sm"
					value={query}
					autocomplete="off"
					spellcheck={false}
					oninput={onQueryInput}
					onkeydown={onSearchKeyDown}
				/>
				{#if query}
					<button
						type="button"
						aria-label="Clear country search"
						class="bare row xcenter ycenter mincurved px-xs text-muted select-none focus-ring"
						onmousedown={(event) => event.preventDefault()}
						onclick={() => {
							clearQuery();
						}}
					>
						<span class="shrink-0"><Icon icon={luX} size={13} /></span>
					</button>
				{/if}
			</div>

			<div id={listId} role="listbox" aria-label="Countries" class="box overflow-hidden max-h-md scroll-y scroll-thin">
				{#each sections as section (section.key)}
					{#if section.label}
						<p class="px-sm pt-xs text-xs text-muted weight-500 select-none">{section.label}</p>
					{/if}
					{#each section.rows as row (row.key)}
						<button
							type="button"
							use:registerRow={row.key}
							id={`${fallbackId}-option-${row.key}`}
							role="option"
							tabindex={-1}
							aria-selected={row.entry.iso === iso}
							data-active={row.key === focusedKey || undefined}
							class={[
								'bare row ycenter gap-sm px-sm py-xs select-none pointer ta-l wfull',
								row.key === focusedKey ? 'bg-panel' : ''
							]}
							onpointermove={(event) => {
								if (event.pointerType === 'mouse') activeKey = row.key;
							}}
							onpointerdown={(event) => event.preventDefault()}
							onclick={() => pickRow(row.entry)}
						>
							<span class="select-none" aria-hidden="true">{flagEmoji(row.entry.iso)}</span>
							<span class="grow min0">{row.entry.name}</span>
							<span class="font-mono text-xs text-muted shrink-0">+{row.entry.dial}</span>
							{#if row.entry.iso === iso}
								<span class="text-theme shrink-0"><Icon icon={luCheck} size={14} /></span>
							{/if}
						</button>
					{/each}
				{/each}
				{#if rows.length === 0}
					<p class="px-sm py-md text-sm text-muted">No countries match the search.</p>
				{/if}
			</div>
		</div>
	{/if}

	{#if message}
		<Field.Error id={errorId} textSize={textSize}>{message}</Field.Error>
	{:else if description}
		<Field.Description id={hintId} textSize={textSize}>{description}</Field.Description>
	{/if}

	{#if name}
		<input type="hidden" {name} value={e164} />
	{/if}

	<span class="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</span>
</div>
