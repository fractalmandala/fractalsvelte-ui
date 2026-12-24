<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luEraser } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';
	import { useShortcutRecorderContext } from './context.js';

	export interface ShortcutRecorderClearProps
		extends Omit<HTMLButtonAttributes, 'class' | 'children' | 'onclick' | 'value'>,
			Omit<ButtonVisualProps, 'pending' | 'class'> {
		label?: string;
		iconSize?: number;
		ref?: HTMLButtonElement | null;
		onclick?: (event: MouseEvent & { currentTarget: HTMLButtonElement }) => void;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label = 'Clear shortcut',
		variant = 'ghost',
		size,
		shape,
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = true,
		iconSize = 14,
		disabled = false,
		type = 'button',
		ref = $bindable(null),
		onclick,
		class: className,
		children,
		...restProps
	}: ShortcutRecorderClearProps = $props();

	const recorder = useShortcutRecorderContext();

	const empty = $derived(recorder.value().length === 0);
	const blocked = $derived(disabled || recorder.disabled() || empty);

	const classes = $derived(
		buildButtonClasses({ iconOnly, pad, gap, textColor, class: className })
	);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));

	function handleClick(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		onclick?.(event);
		if (event.defaultPrevented || blocked) {
			event.preventDefault();
			return;
		}
		recorder.commitEmpty();
		ref?.focus();
	}
</script>

<button
	bind:this={ref}
	{type}
	aria-label={label}
	aria-disabled={blocked ? 'true' : undefined}
	data-slot="shortcut-recorder-clear"
	data-empty={empty ? '' : undefined}
	class={[classes, 'shrink-0']}
	{...attrs}
	{...restProps}
	onclick={handleClick}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luEraser} size={iconSize} />
	{/if}
</button>
