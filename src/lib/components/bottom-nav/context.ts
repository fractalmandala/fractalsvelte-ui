import { createContext } from 'svelte';
import type { BottomNavBadgeTone, BottomNavDistribution } from './bottom-nav-tokens.js';

export interface BottomNavEntry {
	value: string;
	label: () => string;
	disabled: () => boolean;
	node: () => HTMLElement | null;
}

export interface BottomNavContextValue {
	rootDisabled: () => boolean;
	roving: () => boolean;
	distribution: () => BottomNavDistribution;
	badgeTone: () => BottomNavBadgeTone;
	isCurrent: (value: string, fallback: boolean) => boolean;
	tabIndexFor: (value: string) => number;
	activate: (value: string) => void;
	setFocused: (value: string) => void;
	register: (entry: BottomNavEntry) => () => void;
}

export const [getBottomNavContext, setBottomNavContext, hasBottomNavContext] =
	createContext<BottomNavContextValue>();

const FALLBACK_CONTEXT: BottomNavContextValue = {
	rootDisabled: () => false,
	roving: () => false,
	distribution: () => 'spread',
	badgeTone: () => 'neutral',
	isCurrent: (_value, fallback) => fallback,
	tabIndexFor: () => 0,
	activate: () => undefined,
	setFocused: () => undefined,
	register: () => () => undefined
};

export function useBottomNavContext(): BottomNavContextValue {
	return hasBottomNavContext() ? getBottomNavContext() : FALLBACK_CONTEXT;
}
