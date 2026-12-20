import { createContext } from 'svelte';
import type { Size, Tone } from '../../tokens.js';

export interface RatingGroupContextValue {
	tone: () => Tone | undefined;
	size: () => Size;
}

export const [getRatingGroupContext, setRatingGroupContext] =
	createContext<RatingGroupContextValue>();
