import { createContext } from 'svelte';
import type { ControlShape, Size } from '../../tokens.js';

export interface ColorPickerContextValue {
	value: () => string;
	setValue: (next: string) => void;
	disabled: () => boolean;
	size: () => Size;
	shape: () => ControlShape;
}

export const [getColorPickerContext, setColorPickerContext] =
	createContext<ColorPickerContextValue>();
