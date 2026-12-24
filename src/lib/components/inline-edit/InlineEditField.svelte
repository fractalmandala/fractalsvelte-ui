<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import type { ContainerShape, InlineSurface, Size, TextColor, TextSize } from '../../tokens.js';
	import { Input } from '../input/index.js';
	import { Textarea } from '../textarea/index.js';
	import { useInlineEditContext } from './context.js';

	export interface InlineEditFieldProps {
		size?: Size;
		rows?: number;
		shape?: ContainerShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		maxLength?: number;
		fieldClass?: ClassValue;
		oninput?: (event: Event & { currentTarget: HTMLInputElement | HTMLTextAreaElement }) => void;
		onkeydown?: (
			event: KeyboardEvent & { currentTarget: HTMLInputElement | HTMLTextAreaElement }
		) => void;
		onblur?: (event: FocusEvent & { currentTarget: HTMLInputElement | HTMLTextAreaElement }) => void;
		ref?: HTMLElement | null;
		class?: ClassValue;
	}

	let {
		size = 'h-lg',
		rows = 4,
		shape = 'mincurved',
		surface,
		textSize = 'text-sm',
		textColor = 'text-primary',
		maxLength,
		fieldClass,
		oninput,
		onkeydown,
		onblur,
		ref = $bindable(null),
		class: className
	}: InlineEditFieldProps = $props();

	const ctx = useInlineEditContext();

	let inputEl = $state<HTMLInputElement | null>(null);
	let areaEl = $state<HTMLTextAreaElement | null>(null);

	const invalid = $derived(ctx.error() !== null);
	const describedBy = $derived(ctx.error() ? ctx.messageId() : undefined);
	const classes = $derived(['wfull', className]);

	$effect(() => {
		const node = ctx.multiline() ? areaEl : inputEl;
		ref = node;
		ctx.setFieldNode(node);
		return () => ctx.setFieldNode(null);
	});

	function handleInput(event: Event & { currentTarget: HTMLInputElement | HTMLTextAreaElement }) {
		oninput?.(event);
		if (!event.defaultPrevented) ctx.setDraft(event.currentTarget.value);
	}

	function handleKeydown(
		event: KeyboardEvent & { currentTarget: HTMLInputElement | HTMLTextAreaElement }
	) {
		onkeydown?.(event);
		if (event.defaultPrevented) return;
		if (event.key === 'Enter') {
			if (ctx.multiline() && event.shiftKey) return;
			event.preventDefault();
			ctx.submit();
			return;
		}
		if (event.key === 'Escape') {
			event.preventDefault();
			event.stopPropagation();
			ctx.cancel();
		}
	}

	function handleBlur(
		event: FocusEvent & { currentTarget: HTMLInputElement | HTMLTextAreaElement }
	) {
		onblur?.(event);
		if (!event.defaultPrevented) ctx.handleBlur();
	}
</script>

{#if ctx.editing()}
	{#if ctx.multiline()}
		<Textarea.Root
			id={ctx.fieldId()}
			bind:ref={areaEl}
			value={ctx.draft()}
			{rows}
			{shape}
			{surface}
			textSize={textSize}
			textColor={textColor}
			maxlength={maxLength}
			fieldClass={fieldClass}
			aria-label={ctx.label()}
			aria-invalid={invalid ? 'true' : undefined}
			aria-describedby={describedBy}
			class={classes}
			placeholder={ctx.placeholder()}
			oninput={handleInput}
			onkeydown={handleKeydown}
			onblur={handleBlur}
		/>
	{:else}
		<Input.Root
			id={ctx.fieldId()}
			bind:ref={inputEl}
			value={ctx.draft()}
			{size}
			{shape}
			{surface}
			textSize={textSize}
			textColor={textColor}
			maxlength={maxLength}
			fieldClass={fieldClass}
			aria-label={ctx.label()}
			aria-invalid={invalid ? 'true' : undefined}
			aria-describedby={describedBy}
			class={classes}
			placeholder={ctx.placeholder()}
			oninput={handleInput}
			onkeydown={handleKeydown}
			onblur={handleBlur}
		/>
	{/if}
{/if}
