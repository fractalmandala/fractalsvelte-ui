import { createContext } from 'svelte';
import type { Orientation, Tone } from '../../tokens.js';

export interface SliderContextValue {
	tone: () => Tone | undefined;
	orientation: () => Orientation;
}

export const [getSliderContext, setSliderContext] = createContext<SliderContextValue>();
