import { createContext } from 'svelte';

export interface TextMorphContextValue {
	animClass: () => string | undefined;
	enterClass: () => string;
	springClass: () => string | undefined;
}

export const [getTextMorphContext, setTextMorphContext, hasTextMorphContext] =
	createContext<TextMorphContextValue>();

const FALLBACK_CONTEXT: TextMorphContextValue = {
	animClass: () => 'anim-in',
	enterClass: () => 'enter-scale',
	springClass: () => 'spring-gentle'
};

export function useTextMorphContext(): TextMorphContextValue {
	return hasTextMorphContext() ? getTextMorphContext() : FALLBACK_CONTEXT;
}
