import { getContext, setContext } from 'svelte';
import type { TextColor, TextSize } from '../../tokens.js';

export interface NumberFieldState {
	value: number | null;
	formatted: string;
	editing: boolean;
	disabled: boolean;
	empty: boolean;
}

export interface NumberFieldContext {
	inputId: () => string;
	display: () => string;
	draft: () => string;
	editing: () => boolean;
	numeric: () => number | null;
	valueText: () => string;
	disabled: () => boolean;
	readonlyValue: () => boolean;
	requiredValue: () => boolean;
	nameValue: () => string | undefined;
	placeholderValue: () => string | undefined;
	invalidValue: () => boolean;
	hasMin: () => boolean;
	hasMax: () => boolean;
	minValue: () => number;
	maxValue: () => number;
	stepValue: () => number;
	largeStepValue: () => number;
	inputMode: () => 'text' | 'numeric' | 'decimal' | null;
	prefixText: () => string;
	suffixText: () => string;
	hasPrefix: () => boolean;
	hasSuffix: () => boolean;
	textSizeValue: () => TextSize;
	textColorValue: () => TextColor;
	alignClassValue: () => string;
	pressedValue: () => number;
	atLimit: (toward: 1 | -1) => boolean;
	attachInput: (el: HTMLInputElement | null) => void;
	handleInput: (event: Event & { currentTarget: HTMLInputElement }) => void;
	handleKeyDown: (event: KeyboardEvent & { currentTarget: HTMLInputElement }) => void;
	handleKeyUp: (event: KeyboardEvent) => void;
	handleCommit: () => void;
	startHold: (toward: 1 | -1, amount?: number) => void;
	stopHold: () => void;
	stepOnce: (toward: 1 | -1) => void;
}

const NUMBER_FIELD_KEY = Symbol('fractalsvelte-ui:number-field');

export function setNumberFieldContext(value: NumberFieldContext) {
	setContext(NUMBER_FIELD_KEY, value);
}

export function getNumberFieldContext(): NumberFieldContext {
	const context = getContext<NumberFieldContext | undefined>(NUMBER_FIELD_KEY);
	if (!context) {
		throw new Error('NumberField parts must be rendered inside a NumberField.Root');
	}
	return context;
}
