<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useStepperContext, useStepperItemContext, type StepperItemState } from './context.js';
	import StepperIndicator from './StepperIndicator.svelte';
	import { STEPPER_TRIGGER_INK } from './stepper-tokens.js';

	export interface StepperTriggerProps
		extends Omit<
			HTMLButtonAttributes,
			| 'class'
			| 'children'
			| 'value'
			| 'type'
			| 'disabled'
			| 'tabindex'
			| 'onclick'
			| 'aria-current'
			| 'aria-disabled'
			| 'aria-label'
		> {
		text?: string;
		label?: string;
		indicator?: boolean;
		disabled?: boolean;
		textSize?: TextSize;
		textColor?: TextColor;
		onclick?: (event: MouseEvent & { currentTarget: HTMLButtonElement }) => void;
		ref?: HTMLButtonElement | null;
		class?: ClassValue;
		children?: Snippet<[StepperItemState]>;
	}

	let {
		text,
		label,
		indicator = true,
		disabled = false,
		textSize,
		textColor,
		onclick,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: StepperTriggerProps = $props();

	const stepper = useStepperContext();
	const item = useStepperItemContext();

	const status = $derived(item.status());
	const position = $derived(item.index());
	const total = $derived(item.total());
	const current = $derived(status === 'current');
	const along = $derived(stepper.orientation() === 'horizontal');
	const blocked = $derived(item.disabled() || disabled);
	const tabStop = $derived(stepper.tabStop() === position && !blocked);
	const line = $derived(
		stepper.connectors() && along && (total === 0 || position < total - 1)
	);
	const size = $derived(textSize ?? stepper.textSize());
	const ink = $derived(textColor ?? STEPPER_TRIGGER_INK[status]);
	const state = $derived<StepperItemState>({
		index: position,
		total,
		status,
		selected: current,
		locked: item.locked()
	});

	$effect(() => {
		const node = ref;
		item.setTriggerNode(node);
		return () => item.setTriggerNode(null);
	});

	function handleClick(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		onclick?.(event);
		if (event.defaultPrevented || blocked) return;
		item.activate();
	}
</script>

<button
	bind:this={ref}
	type="button"
	id={item.triggerId()}
	aria-disabled={blocked || undefined}
	aria-label={label || undefined}
	tabindex={tabStop ? 0 : -1}
	data-slot="stepper-trigger"
	data-state={status}
	data-locked={item.locked() || undefined}
	class={[
		'bare',
		'row',
		'ycenter',
		'gap-sm',
		'min0',
		'ta-l',
		'select-none',
		'focus-ring',
		'weight-500',
		blocked ? 'pointer-none dim' : 'pointer',
		size,
		ink,
		className
	]}
	onclick={handleClick}
	{...restProps}
>
	{#if indicator}
		<StepperIndicator />
	{/if}
	{#if children}
		{@render children(state)}
	{:else if text}
		<span class="min0">{text}</span>
	{:else}
		<span class="min0">{item.label()}</span>
	{/if}
</button>

{#if line}
	<span class="grow min0 bt-sub" aria-hidden="true"></span>
{/if}
