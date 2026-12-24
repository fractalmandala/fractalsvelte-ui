<script lang="ts">
	import { onDestroy, tick } from 'svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { setInlineEditContext } from './context.js';
	import {
		inlineEditPhaseText,
		INLINE_EDIT_SAVED_MS,
		type InlineEditBlur,
		type InlineEditCaretMode,
		type InlineEditPhase
	} from './inline-edit-tokens.js';

	export interface InlineEditRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'value' | 'type' | 'oninput' | 'onchange' | 'onblur'
		> {
		value?: string;
		editing?: boolean;
		label: string;
		placeholder?: string;
		onSave?: (next: string) => void | Promise<unknown>;
		validate?: (next: string) => string | null | undefined;
		multiline?: boolean;
		editable?: boolean;
		blur?: InlineEditBlur;
		disabled?: boolean;
		onValueChange?: (next: string) => void;
		onEditingChange?: (editing: boolean) => void;
		onPhaseChange?: (phase: InlineEditPhase) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		value = $bindable(''),
		editing = $bindable(false),
		label,
		placeholder = '',
		onSave,
		validate,
		multiline = false,
		editable = true,
		blur = 'commit',
		disabled = false,
		onValueChange,
		onEditingChange,
		onPhaseChange,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: InlineEditRootProps = $props();

	const fallbackId = $props.id();
	const fieldId = `${fallbackId}-field`;
	const messageId = `${fallbackId}-message`;
	const announceId = `${fallbackId}-announce`;

	let draft = $state('');
	let phase = $state<InlineEditPhase>('idle');
	let error = $state<string | null>(null);
	let caret = $state<InlineEditCaretMode>('all');
	let announcement = $state('');
	let saveRun = 0;
	let timer: ReturnType<typeof setTimeout> | undefined;

	let fieldNode: HTMLInputElement | HTMLTextAreaElement | null = null;
	let displayNode: HTMLButtonElement | null = null;

	const pending = $derived(phase === 'pending');

	onDestroy(() => {
		if (timer !== undefined) clearTimeout(timer);
	});

	function isPromiseLike(candidate: unknown): candidate is PromiseLike<unknown> {
		return (
			typeof candidate === 'object' &&
			candidate !== null &&
			typeof (candidate as PromiseLike<unknown>).then === 'function'
		);
	}

	function write(next: string) {
		value = next;
		onValueChange?.(next);
	}

	function setPhase(next: InlineEditPhase) {
		phase = next;
		announcement = inlineEditPhaseText(next, label);
		onPhaseChange?.(next);
	}

	function clean(text: string) {
		return multiline ? text.replace(/\s+$/, '') : text.replace(/\s+/g, ' ').trim();
	}

	function focusField() {
		void (async () => {
			await tick();
			const node = fieldNode;
			if (!node) return;
			node.focus({ preventScroll: true });
			if (caret === 'all') {
				node.select();
				return;
			}
			const at = caret === 'start' ? 0 : node.value.length;
			node.setSelectionRange(at, at);
		})();
	}

	function focusDisplay() {
		void (async () => {
			await tick();
			displayNode?.focus({ preventScroll: true });
		})();
	}

	function close(returnFocus: boolean) {
		editing = false;
		onEditingChange?.(false);
		if (returnFocus) focusDisplay();
	}

	function flashSaved(run: number) {
		if (timer !== undefined) clearTimeout(timer);
		timer = setTimeout(() => {
			if (run === saveRun && phase === 'saved') setPhase('idle');
		}, INLINE_EDIT_SAVED_MS);
	}

	function begin(mode: InlineEditCaretMode = 'all') {
		if (editing || pending || !editable || disabled) return;
		draft = value;
		caret = mode;
		error = null;
		if (phase !== 'idle') setPhase('idle');
		editing = true;
		onEditingChange?.(true);
		focusField();
	}

	function submit() {
		if (!editing || pending) return;
		const next = clean(draft);
		const problem = validate?.(next) ?? null;
		if (problem !== null) {
			error = problem;
			setPhase('failed');
			focusField();
			return;
		}
		error = null;
		if (next === value) {
			close(true);
			return;
		}
		const previous = value;
		const run = ++saveRun;
		write(next);
		const result = onSave?.(next);
		if (!isPromiseLike(result)) {
			close(true);
			if (onSave) {
				setPhase('saved');
				flashSaved(run);
			}
			return;
		}
		close(true);
		setPhase('pending');
		Promise.resolve(result).then(
			() => {
				if (run !== saveRun) return;
				setPhase('saved');
				flashSaved(run);
			},
			() => {
				if (run !== saveRun) return;
				write(previous);
				error = 'That change could not be saved. Restore it and try again.';
				setPhase('failed');
			}
		);
	}

	function cancel() {
		if (!editing || pending) return;
		draft = value;
		error = null;
		close(true);
	}

	function setDraft(next: string) {
		draft = next;
		const problem = validate?.(clean(next)) ?? null;
		if (problem !== null) {
			error = problem;
			return;
		}
		if (error !== null) error = null;
		if (phase === 'failed') setPhase('idle');
	}

	function handleBlur() {
		if (!editing || pending) return;
		if (blur === 'commit') submit();
		else if (blur === 'cancel') cancel();
	}

	setInlineEditContext({
		label: () => label,
		placeholder: () => placeholder,
		text: () => value,
		draft: () => draft,
		editing: () => editing,
		editable: () => editable && !disabled,
		disabled: () => disabled,
		multiline: () => multiline,
		phase: () => phase,
		error: () => error,
		caretMode: () => caret,
		fieldId: () => fieldId,
		messageId: () => messageId,
		announceId: () => announceId,
		blur: () => blur,
		setDraft,
		begin,
		submit,
		cancel,
		handleBlur,
		setFieldNode: (node) => {
			fieldNode = node;
		},
		setDisplayNode: (node) => {
			displayNode = node;
		}
	});
</script>

<div
	bind:this={ref}
	data-slot="inline-edit-root"
	class={['box', 'gap-xs', 'min0', 'ta-l', className]}
	{...restProps}
>
	{@render children?.()}
</div>

<span id={announceId} class="sr-only" role="status" aria-live="polite" aria-atomic="true">
	{announcement}
</span>
