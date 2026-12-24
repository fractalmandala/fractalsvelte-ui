<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luPencil } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Pad, TextColor, TextSize } from '../../tokens.js';
	import { useInlineEditContext } from './context.js';
	import { inlineEditVariantClasses, type InlineEditVariant } from './inline-edit-tokens.js';

	export interface InlineEditDisplayProps
		extends Omit<
			HTMLAttributes<HTMLElement>,
			'class' | 'children' | 'value' | 'onclick' | 'onkeydown'
		> {
		variant?: InlineEditVariant;
		textSize?: TextSize;
		textColor?: TextColor;
		emptyText?: string;
		hint?: boolean;
		pad?: Pad;
		onclick?: (event: MouseEvent & { currentTarget: HTMLButtonElement }) => void;
		onkeydown?: (event: KeyboardEvent & { currentTarget: HTMLButtonElement }) => void;
		ref?: HTMLButtonElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		variant = 'title',
		textSize,
		textColor = 'text-primary',
		emptyText = 'Nothing set',
		hint = true,
		pad = 'pad-xs',
		onclick,
		onkeydown,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: InlineEditDisplayProps = $props();

	const ctx = useInlineEditContext();

	const text = $derived(ctx.text());
	const isEmpty = $derived(text === '');
	const pending = $derived(ctx.phase() === 'pending');
	const error = $derived(ctx.error());
	const axisClasses = $derived(inlineEditVariantClasses(variant));

	function register(node: HTMLButtonElement) {
		ctx.setDisplayNode(node);
		return () => ctx.setDisplayNode(null);
	}

	function handleClick(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		onclick?.(event);
		if (event.defaultPrevented) return;
		ctx.begin(event.detail === 0 ? 'all' : 'end');
	}

	function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLButtonElement }) {
		onkeydown?.(event);
		if (event.defaultPrevented) return;
		if (event.key === 'F2') {
			event.preventDefault();
			ctx.begin('all');
		}
	}
</script>

{#if !ctx.editing()}
	{#if ctx.editable()}
		<button
			bind:this={ref}
			type="button"
			data-slot="inline-edit-display"
			data-pending={pending ? '' : undefined}
			aria-label={`Edit ${ctx.label()}`}
			aria-busy={pending ? 'true' : undefined}
			aria-describedby={error ? ctx.messageId() : undefined}
			class={[
				'bare',
				'row',
				'ycenter',
				'xbetween',
				'gap-xs',
				'wfull',
				'min0',
				'mincurved',
				'focus-ring',
				'press',
				'cursor-text',
				'select-none',
				pad,
				...(textSize ? [textSize] : axisClasses),
				isEmpty ? 'text-muted' : textColor,
				isEmpty ? 'underline-dotted' : '',
				pending ? 'dim' : '',
				className
			]}
			{...restProps}
			onclick={handleClick}
			onkeydown={handleKeydown}
			{@attach register}
		>
			<span class="grow min0 ta-l truncate">
				{#if children}
					{@render children()}
				{:else}
					{isEmpty ? emptyText : text}
				{/if}
			</span>
			{#if hint}
				<span class="row ycenter xcenter shrink-0 text-muted" aria-hidden="true">
					<Icon icon={luPencil} size={13} />
				</span>
			{/if}
		</button>
	{:else}
		<span
			data-slot="inline-edit-display"
			data-readonly=""
			class={[
				'row',
				'ycenter',
				'xbetween',
				'gap-xs',
				'wfull',
				'min0',
				pad,
				...(textSize ? [textSize] : axisClasses),
				isEmpty ? 'text-muted' : textColor,
				className
			]}
			{...restProps}
		>
			<span class="grow min0 ta-l truncate">
				{#if children}
					{@render children()}
				{:else}
					{isEmpty ? emptyText : text}
				{/if}
			</span>
		</span>
	{/if}
{/if}
