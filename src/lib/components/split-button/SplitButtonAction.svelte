<script lang="ts">
	import { createPendingAction } from '../../internal/pending.svelte.js';
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';
	import { useSplitButtonContext } from './context.js';

	type BaseHTMLAttributes = Omit<
		HTMLButtonAttributes,
		'class' | 'children' | 'onclick' | 'type' | 'disabled'
	>;

	export interface SplitButtonActionProps extends BaseHTMLAttributes, ButtonVisualProps {
		type?: HTMLButtonAttributes['type'];
		disabled?: boolean;
		onclick?: (event: MouseEvent) => unknown;
		ref?: HTMLElement | null;
		children?: Snippet;
	}

	let {
		variant,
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
		disabled,
		onclick,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: SplitButtonActionProps = $props();

	const visuals = useSplitButtonContext();
	const action = createPendingAction();

	const groupDisabled = $derived(disabled ?? visuals.disabled());
	const isPending = $derived(pending || action.pending);
	const classes = $derived(
		buildButtonClasses({
			iconOnly,
			pad: pad ?? visuals.pad(),
			gap: gap ?? visuals.gap(),
			textColor: textColor ?? visuals.textColor(),
			class: className
		})
	);
	const attrs = $derived(
		buildButtonAttrs({
			variant: variant ?? visuals.variant(),
			size: size ?? visuals.size(),
			shape: shape ?? visuals.shape(),
			tone: tone ?? visuals.tone(),
			textSize: textSize ?? visuals.textSize(),
			pending: isPending
		})
	);

	function handleClick(event: MouseEvent): void {
		if (groupDisabled || isPending) {
			event.preventDefault();
			return;
		}
		action.run(onclick, event);
	}
</script>

<button
	{...restProps}
	bind:this={ref}
	{type}
	disabled={groupDisabled}
	data-slot="split-button-action"
	data-disabled={groupDisabled ? '' : undefined}
	aria-disabled={isPending || groupDisabled ? 'true' : undefined}
	class={classes}
	onclick={handleClick}
	{...attrs}
>
	{@render children?.()}
</button>
