<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luMinus } from '@fractaldesign/icons/lucide';
	import { getNumberFieldContext } from './context.js';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';

	export interface NumberFieldDecrementProps
		extends Omit<HTMLButtonAttributes, 'class' | 'children' | 'type' | 'disabled'> {
		label?: string;
		ref?: HTMLButtonElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label = 'Decrease',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: NumberFieldDecrementProps = $props();

	const ctx = getNumberFieldContext();
</script>

<button
	bind:this={ref}
	type="button"
	disabled={ctx.disabled() || ctx.readonlyValue()}
	aria-controls={ctx.inputId()}
	aria-label={label}
	aria-disabled={ctx.atLimit(-1) || undefined}
	data-slot="number-field-decrement"
	data-pressed={ctx.pressedValue() < 0 || undefined}
	class={['bare row xcenter ycenter square shrink-0 select-none press focus-ring text-muted', className]}
	onpointerdown={(event) => {
		if (event.button === 0) {
			event.preventDefault();
			ctx.startHold(-1, ctx.stepValue());
		}
	}}
	onpointerup={ctx.stopHold}
	onpointerleave={ctx.stopHold}
	onpointercancel={ctx.stopHold}
	onclick={(event) => {
		if (event.detail === 0) ctx.stepOnce(-1);
	}}
	oncontextmenu={(event) => event.preventDefault()}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luMinus} size={15} />
	{/if}
</button>
