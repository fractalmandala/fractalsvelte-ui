import { createContext } from 'svelte';
import type { TopNavVariant } from './top-nav-tokens.js';

export interface TopNavEntry {
	value: string;
	label: () => string;
	disabled: () => boolean;
	node: () => HTMLElement | null;
}

export interface TopNavContextValue {
	rootDisabled: () => boolean;
	roving: () => boolean;
	variant: () => TopNavVariant;
	isCurrent: (value: string, fallback: boolean) => boolean;
	tabIndexFor: (value: string) => number;
	activate: (value: string) => void;
	setFocused: (value: string) => void;
	register: (entry: TopNavEntry) => () => void;
}

export const [getTopNavContext, setTopNavContext, hasTopNavContext] =
	createContext<TopNavContextValue>();

const FALLBACK_CONTEXT: TopNavContextValue = {
	rootDisabled: () => false,
	roving: () => false,
	variant: () => 'underline',
	isCurrent: (_value, fallback) => fallback,
	tabIndexFor: () => 0,
	activate: () => undefined,
	setFocused: () => undefined,
	register: () => () => undefined
};

export function useTopNavContext(): TopNavContextValue {
	return hasTopNavContext() ? getTopNavContext() : FALLBACK_CONTEXT;
}
