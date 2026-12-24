import NumberFieldDecrement, { type NumberFieldDecrementProps } from './NumberFieldDecrement.svelte';
import NumberFieldIncrement, { type NumberFieldIncrementProps } from './NumberFieldIncrement.svelte';
import NumberFieldInput, { type NumberFieldInputProps } from './NumberFieldInput.svelte';
import NumberFieldRoot, {
	type NumberFieldAffix,
	type NumberFieldFormatOptions,
	type NumberFieldRootProps
} from './NumberFieldRoot.svelte';
import type { NumberFieldContext, NumberFieldState } from './context.js';

export const NumberField = {
	Root: NumberFieldRoot,
	Input: NumberFieldInput,
	Decrement: NumberFieldDecrement,
	Increment: NumberFieldIncrement
} as const;

export type {
	NumberFieldAffix,
	NumberFieldContext,
	NumberFieldFormatOptions,
	NumberFieldDecrementProps,
	NumberFieldIncrementProps,
	NumberFieldInputProps,
	NumberFieldRootProps,
	NumberFieldState
};
