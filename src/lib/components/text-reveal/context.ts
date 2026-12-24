import { createContext } from 'svelte';

export interface TextRevealContextValue {
	unit: () => 'word' | 'char';
	clip: () => boolean;
	gapClass: () => string | undefined;
	enterClass: () => string;
	springClass: () => string | undefined;
}

export const [getTextRevealContext, setTextRevealContext, hasTextRevealContext] =
	createContext<TextRevealContextValue>();

const FALLBACK_CONTEXT: TextRevealContextValue = {
	unit: () => 'word',
	clip: () => true,
	gapClass: () => 'gap-xs',
	enterClass: () => 'enter-edge-bottom',
	springClass: () => 'spring-slow'
};

export function useTextRevealContext(): TextRevealContextValue {
	return hasTextRevealContext() ? getTextRevealContext() : FALLBACK_CONTEXT;
}
