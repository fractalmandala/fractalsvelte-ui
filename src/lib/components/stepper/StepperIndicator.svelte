<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck, luTriangleAlert } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, Size, TextSize } from '../../tokens.js';
	import { useStepperContext, useStepperItemContext } from './context.js';
	import { STEPPER_INDICATOR_CLASSES, STEPPER_INDICATOR_TONES } from './stepper-tokens.js';

	export interface StepperIndicatorProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children'> {
		number?: boolean;
		check?: boolean;
		text?: string;
		size?: Size;
		shape?: ControlShape;
		textSize?: TextSize;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		number = true,
		check = true,
		text,
		size,
		shape,
		textSize,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: StepperIndicatorProps = $props();

	const stepper = useStepperContext();
	const item = useStepperItemContext();

	const status = $derived(item.status());
	const tone = $derived(STEPPER_INDICATOR_TONES[status]);
	const fill = $derived(STEPPER_INDICATOR_CLASSES[status]);
	const glyph = $derived(
		status === 'error' ? luTriangleAlert : status === 'complete' && check ? luCheck : null
	);
</script>

<span
	bind:this={ref}
	aria-hidden="true"
	data-slot="stepper-indicator"
	data-state={status}
	data-tone={tone || undefined}
	class={[
		'row',
		'xcenter',
		'ycenter',
		'square',
		'shrink-0',
		'weight-600',
		'tabular-nums',
		size ?? stepper.indicatorSize(),
		shape ?? stepper.indicatorShape(),
		textSize ?? 'text-xs',
		fill,
		className
	]}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else if glyph}
		<Icon icon={glyph} size={14} />
	{:else if number}
		{text || String(item.index() + 1)}
	{/if}
</span>
