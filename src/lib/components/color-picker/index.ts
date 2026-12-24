import ColorPickerInput, { type ColorPickerInputProps } from './ColorPickerInput.svelte';
import ColorPickerNative, { type ColorPickerNativeProps } from './ColorPickerNative.svelte';
import ColorPickerRoot, { type ColorPickerRootProps } from './ColorPickerRoot.svelte';

export const ColorPicker = {
	Root: ColorPickerRoot,
	Native: ColorPickerNative,
	Input: ColorPickerInput
} as const;

export type { ColorPickerInputProps, ColorPickerNativeProps, ColorPickerRootProps };
