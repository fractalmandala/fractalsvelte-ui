<script lang="ts">
	import { getNumberFieldContext } from './context.js';
	import type { ClassValue, HTMLInputAttributes } from 'svelte/elements';

	export interface NumberFieldInputProps
		extends Omit<
			HTMLInputAttributes,
			| 'class'
			| 'value'
			| 'id'
			| 'type'
			| 'role'
			| 'inputmode'
			| 'disabled'
			| 'required'
			| 'readonly'
			| 'placeholder'
			| 'autocomplete'
			| 'spellcheck'
		> {
		ref?: HTMLInputElement | null;
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: NumberFieldInputProps = $props();

	const ctx = getNumberFieldContext();

	let el = $state<HTMLInputElement | null>(null);

	$effect(() => {
		if (el) ctx.attachInput(el);
		ref = el;
	});
</script>

<input
	bind:this={el}
	data-slot="number-field-input"
	data-text-size={ctx.textSizeValue()}
	id={ctx.inputId()}
	type="text"
	role="spinbutton"
	inputmode={ctx.inputMode()}
	autocomplete="off"
	spellcheck={false}
	disabled={ctx.disabled()}
	required={ctx.requiredValue()}
	readonly={ctx.readonlyValue()}
	placeholder={ctx.placeholderValue()}
	value={ctx.editing() ? ctx.draft() : ctx.display()}
	aria-valuenow={ctx.numeric() ?? undefined}
	aria-valuetext={ctx.numeric() === null ? undefined : ctx.valueText()}
	aria-valuemin={ctx.hasMin() ? ctx.minValue() : undefined}
	aria-valuemax={ctx.hasMax() ? ctx.maxValue() : undefined}
	aria-invalid={ctx.invalidValue() ? 'true' : undefined}
	class={['input wfull hfull min0 tabular-nums', ctx.alignClassValue(), ctx.textColorValue(), className]}
	oninput={ctx.handleInput}
	onkeydown={ctx.handleKeyDown}
	onkeyup={ctx.handleKeyUp}
	onblur={ctx.handleCommit}
	{...restProps}
/>
