import { createContext } from 'svelte';
import type {
	ControlShape,
	Gap,
	Pad,
	Size,
	TextColor,
	TextSize,
	Tone,
	Variant
} from '../../tokens.js';

export interface SplitButtonVisuals {
	variant: () => Variant;
	size: () => Size | undefined;
	shape: () => ControlShape;
	tone: () => Tone | undefined;
	pad: () => Pad | undefined;
	gap: () => Gap | undefined;
	textSize: () => TextSize | undefined;
	textColor: () => TextColor | undefined;
	disabled: () => boolean;
}

export const [getSplitButtonContext, setSplitButtonContext, hasSplitButtonContext] =
	createContext<SplitButtonVisuals>();

const FALLBACK_CONTEXT: SplitButtonVisuals = {
	variant: () => 'primary',
	size: () => undefined,
	shape: () => 'modern',
	tone: () => undefined,
	pad: () => undefined,
	gap: () => undefined,
	textSize: () => undefined,
	textColor: () => undefined,
	disabled: () => false
};

export function useSplitButtonContext(): SplitButtonVisuals {
	return hasSplitButtonContext() ? getSplitButtonContext() : FALLBACK_CONTEXT;
}
