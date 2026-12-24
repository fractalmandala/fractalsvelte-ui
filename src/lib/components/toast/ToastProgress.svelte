<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssSize } from '../../internal/size-var.svelte.js';
	import { TONE_BG_CLASS } from '../../internal/tone-classes.js';
	import { getToastItemContext } from './context.js';
	import type { ControlShape, Tone } from '../../tokens.js';

	export interface ToastProgressProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		tone?: Tone;
		shape?: ControlShape;
		class?: ClassValue;
	}

	let {
		tone,
		shape = 'round',
		class: className,
		...restProps
	}: ToastProgressProps = $props();

	const itemCtx = getToastItemContext();

	const fraction = $derived.by(() => (itemCtx ? itemCtx.fraction() : 1));
	const width = $derived(`${Math.max(0, Math.min(1, fraction)) * 100}%`);
	const fillBg = $derived(tone ? TONE_BG_CLASS[tone] : 'bg-theme');
</script>

<div
	data-slot="toast-progress"
	class={['relative wfull overflow-hidden bg-panel border-subtle h-xs', shape, className]}
	{...restProps}
>
	<div
		data-slot="toast-progress-indicator"
		class={['hfull sized spring spring-snappy shrink-0', shape, fillBg]}
		{@attach cssSize(width)}
	></div>
</div>
