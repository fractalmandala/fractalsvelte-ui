import { getContext, setContext } from 'svelte';
import type { ControlShape, Size } from '../../tokens.js';

export interface PinInputContext {
	size: () => Size;
	shape: () => ControlShape;
}

const PIN_INPUT_KEY = Symbol('fractalsvelte-ui:pin-input');

export function setPinInputContext(value: PinInputContext) {
	setContext(PIN_INPUT_KEY, value);
}

export function getPinInputContext(): PinInputContext | undefined {
	return getContext<PinInputContext | undefined>(PIN_INPUT_KEY);
}
