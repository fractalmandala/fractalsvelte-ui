<script lang="ts">
	import { untrack } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import type {
		ControlShape,
		InlineSurface,
		Size,
		TextColor,
		TextSize
	} from '../../tokens.js';
	import { useMentionInputContext } from './context.js';

	export interface MentionInputFieldProps {
		placeholder?: string;
		rows?: number;
		size?: Size;
		shape?: ControlShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		ref?: HTMLInputElement | HTMLTextAreaElement | null;
		class?: ClassValue;
	}

	let {
		placeholder = '',
		rows = 4,
		size = 'h-lg',
		shape = 'mincurved',
		surface,
		textSize = 'text-sm',
		textColor = 'text-primary',
		ref = $bindable(null),
		class: className
	}: MentionInputFieldProps = $props();

	const ctx = useMentionInputContext();

	const expanded = $derived(ctx.open());
	const activeDescendant = $derived(ctx.activeId());
	const fieldLabel = $derived(ctx.label());
	const disabled = $derived(ctx.disabled());
	const describedById = $derived(
		[ctx.statusId(), ctx.describedBy()].filter((part): part is string => Boolean(part)).join(' ')
	);

	function syncSelection() {
		const node = ref;
		if (!node) return;
		ctx.refresh(node.selectionStart ?? 0, node.selectionEnd ?? 0);
	}

	$effect(() => {
		untrack(() => ctx.setFieldNode(ref));
		return () => untrack(() => ctx.setFieldNode(null));
	});

	$effect(() => {
		const node = ref;
		if (!node) return;
		const next = ctx.text();
		if (node.value !== next) node.value = next;
		if (typeof document !== 'undefined' && document.activeElement === node) {
			const selection = ctx.selection();
			if (node.selectionStart !== selection.start || node.selectionEnd !== selection.end) {
				node.setSelectionRange(selection.start, selection.end);
			}
		}
	});
</script>

<span
	data-slot="mention-input-field"
	data-multiline={ctx.multiline() || undefined}
	class={['field border bg-input px-sm', ctx.multiline() ? 'py-sm' : '', shape, surface]}
>
	{#if ctx.multiline()}
		<textarea
			bind:this={ref}
			id={ctx.fieldId()}
			role="combobox"
			{rows}
			{placeholder}
			aria-label={fieldLabel}
			aria-expanded={expanded}
			aria-controls={ctx.listId()}
			aria-activedescendant={activeDescendant ?? undefined}
			aria-autocomplete="list"
			aria-haspopup="listbox"
			aria-describedby={describedById || undefined}
			aria-disabled={disabled || undefined}
			disabled={disabled}
			data-slot="mention-input-textarea"
			data-text-size={textSize}
			class={['input wfull', textColor, className]}
			oninput={(event: Event & { currentTarget: HTMLTextAreaElement }) => {
				const node = event.currentTarget;
				ctx.setText(node.value, node.selectionStart ?? 0, node.selectionEnd ?? 0);
			}}
			onkeydown={(event: KeyboardEvent) => ctx.keydown(event)}
			onfocus={() => ctx.focusIn()}
			onblur={() => ctx.focusOut()}
			onkeyup={syncSelection}
			onclick={syncSelection}
			onselect={syncSelection}
		></textarea>
	{:else}
		<input
			bind:this={ref}
			id={ctx.fieldId()}
			role="combobox"
			type="text"
			{placeholder}
			aria-label={fieldLabel}
			aria-expanded={expanded}
			aria-controls={ctx.listId()}
			aria-activedescendant={activeDescendant ?? undefined}
			aria-autocomplete="list"
			aria-haspopup="listbox"
			aria-describedby={describedById || undefined}
			aria-disabled={disabled || undefined}
			disabled={disabled}
			data-slot="mention-input-input"
			data-text-size={textSize}
			class={['input wfull', size, textColor, className]}
			oninput={(event: Event & { currentTarget: HTMLInputElement }) => {
				const node = event.currentTarget;
				ctx.setText(node.value, node.selectionStart ?? 0, node.selectionEnd ?? 0);
			}}
			onkeydown={(event: KeyboardEvent) => ctx.keydown(event)}
			onfocus={() => ctx.focusIn()}
			onblur={() => ctx.focusOut()}
			onkeyup={syncSelection}
			onclick={syncSelection}
			onselect={syncSelection}
		/>
	{/if}
</span>
