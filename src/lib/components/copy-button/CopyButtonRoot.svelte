<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck, luCopy } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';
	import { createPendingAction } from '../../internal/pending.svelte.js';

	type BaseHTMLAttributes = Omit<
		HTMLButtonAttributes,
		'class' | 'children' | 'onclick' | 'type' | 'disabled'
	>;

	export interface CopyButtonRootProps extends BaseHTMLAttributes, ButtonVisualProps {
		text: string | (() => string);
		label?: string;
		copiedLabel?: string;
		timeout?: number;
		onCopy?: (text: string) => void;
		type?: HTMLButtonAttributes['type'];
		disabled?: boolean;
		onclick?: (event: MouseEvent) => unknown;
		ref?: HTMLElement | null;
		children?: Snippet;
	}

	let {
		text,
		label = 'Copy',
		copiedLabel = 'Copied',
		timeout = 2000,
		onCopy,
		variant = 'secondary',
		size,
		shape,
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = false,
		pending = false,
		type = 'button',
		disabled = false,
		onclick,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: CopyButtonRootProps = $props();

	const action = createPendingAction();
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => () => clearTimeout(timer));

	const iconMode = $derived(children === undefined);
	const isPending = $derived(pending || action.pending);
	const classes = $derived(
		buildButtonClasses({
			iconOnly: iconOnly || iconMode,
			pad,
			gap,
			textColor,
			class: className
		})
	);
	const attrs = $derived(
		buildButtonAttrs({ variant, size, shape, tone, textSize, pending: isPending })
	);
	const copiedClass = $derived(textColor ?? 'text-success');

	function legacyCopy(value: string): boolean {
		const area = document.createElement('textarea');
		area.value = value;
		area.setAttribute('readonly', '');
		area.className = 'sr-only';
		document.body.appendChild(area);
		area.select();
		let ok = false;
		try {
			ok = document.execCommand('copy');
		} catch {
			ok = false;
		}
		area.remove();
		return ok;
	}

	async function runCopy(): Promise<void> {
		const value = typeof text === 'function' ? text() : text;
		let ok = false;
		try {
			await navigator.clipboard.writeText(value);
			ok = true;
		} catch {
			ok = legacyCopy(value);
		}
		if (!ok) return;
		copied = true;
		onCopy?.(value);
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), timeout);
	}

	function handleClick(event: MouseEvent): void {
		if (disabled || isPending) {
			event.preventDefault();
			return;
		}
		onclick?.(event);
		if (event.defaultPrevented) return;
		action.run(() => runCopy(), event);
	}
</script>

<button
	{...restProps}
	bind:this={ref}
	{type}
	{disabled}
	data-slot="copy-button"
	data-disabled={disabled ? '' : undefined}
	aria-disabled={isPending || disabled ? 'true' : undefined}
	aria-label={iconMode ? label : undefined}
	title={copied ? copiedLabel : label}
	class={classes}
	onclick={handleClick}
	{...attrs}
>
	{#if iconMode}
		<Icon icon={copied ? luCheck : luCopy} size={15} class={copied ? copiedClass : undefined} />
	{:else if copied}
		<span class={copiedClass}>{copiedLabel}</span>
	{:else}
		{@render children?.()}
	{/if}
</button>

<span class="sr-only" role="status" aria-live="polite">{copied ? copiedLabel : ''}</span>
