import { createContext } from 'svelte';
import type { TextColor, TextSize } from '../../tokens.js';
import type {
	AnimatedCounterEnterMode,
	AnimatedCounterTrend
} from './animated-counter-tokens.js';

export interface AnimatedCounterContextValue {
	displayed: () => number;
	displayedText: () => string;
	settledText: () => string;
	target: () => number;
	trend: () => AnimatedCounterTrend;
	delta: () => number;
	running: () => boolean;
	armed: () => boolean;
	formatText: (value: number) => string;
	textSize: () => TextSize;
	textColor: () => TextColor;
	stagger: () => number;
	enterMode: () => AnimatedCounterEnterMode;
	suffix: () => string;
}

export const [getAnimatedCounterContext, setAnimatedCounterContext, hasAnimatedCounterContext] =
	createContext<AnimatedCounterContextValue>();

const FALLBACK_CONTEXT: AnimatedCounterContextValue = {
	displayed: () => 0,
	displayedText: () => '0',
	settledText: () => '0',
	target: () => 0,
	trend: () => 'none',
	delta: () => 0,
	running: () => false,
	armed: () => true,
	formatText: (value) => String(value),
	textSize: () => 'text-2xl',
	textColor: () => 'text-primary',
	stagger: () => 40,
	enterMode: () => 'plain',
	suffix: () => ''
};

export function useAnimatedCounterContext(): AnimatedCounterContextValue {
	return hasAnimatedCounterContext() ? getAnimatedCounterContext() : FALLBACK_CONTEXT;
}
