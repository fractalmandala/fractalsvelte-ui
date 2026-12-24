import AnimatedCounterDigits, { type AnimatedCounterDigitsProps } from './AnimatedCounterDigits.svelte';
import AnimatedCounterRoot, {
	type AnimatedCounterRootProps,
	type AnimatedCounterState
} from './AnimatedCounterRoot.svelte';
import AnimatedCounterTrend, {
	type AnimatedCounterTrendProps,
	type AnimatedCounterTrendState
} from './AnimatedCounterTrend.svelte';
import AnimatedCounterValue, {
	type AnimatedCounterValueProps,
	type AnimatedCounterValueState
} from './AnimatedCounterValue.svelte';

export const AnimatedCounter = {
	Root: AnimatedCounterRoot,
	Value: AnimatedCounterValue,
	Digits: AnimatedCounterDigits,
	Trend: AnimatedCounterTrend
} as const;

export type {
	AnimatedCounterDigitsProps,
	AnimatedCounterRootProps,
	AnimatedCounterState,
	AnimatedCounterTrendProps,
	AnimatedCounterTrendState,
	AnimatedCounterValueProps,
	AnimatedCounterValueState
};

export type { AnimatedCounterContextValue } from './context.js';

export {
	ANIMATED_COUNTER_DEFAULT_DURATION,
	ANIMATED_COUNTER_DEFAULT_STAGGER,
	ANIMATED_COUNTER_DIRECTIONS,
	ANIMATED_COUNTER_EASINGS,
	ANIMATED_COUNTER_ENTER_MODES,
	ANIMATED_COUNTER_FORMATS,
	ANIMATED_COUNTER_MOTION_MODES,
	ANIMATED_COUNTER_TOLERANCE,
	ANIMATED_COUNTER_TRENDS,
	ANIMATED_COUNTER_WEIGHTS,
	clampDecimals,
	clampFraction,
	counterAlignClass,
	counterChars,
	counterEase,
	counterNow,
	counterTrendClass,
	counterTrendLabel,
	formatCounterValue,
	prefersReducedMotion,
	resolveCounterTrend,
	type AnimatedCounterAlign,
	type AnimatedCounterDirection,
	type AnimatedCounterEase,
	type AnimatedCounterEnterMode,
	type AnimatedCounterFormat,
	type AnimatedCounterFormatOptions,
	type AnimatedCounterMotionMode,
	type AnimatedCounterTrend,
	type AnimatedCounterWeight
} from './animated-counter-tokens.js';
